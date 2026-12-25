import React, { useMemo, useState } from "react";
import { Helmet } from "react-helmet-async";
import { useQuery } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { FiSearch, FiPlus, FiMinus, FiTrash2 } from "react-icons/fi";
import { FaCashRegister, FaMoneyBillWave } from "react-icons/fa";
import Swal from "sweetalert2";
import { toast } from "react-toastify";
import SectionIntro from "../../Shared/SectionIntro";
import Loading from "../../Loading/Loading";
import { useMenuData } from "../../../hooks/useMenuData";
import useAxiosSecure from "../../../hooks/useAxiosSecure";
import useAuth from "../../../hooks/useAuth";

const CATEGORIES = ["all", "salad", "pizza", "soup", "dessert", "drinks", "offered"];

const PosOrder = () => {
  const { user, loading: authLoading } = useAuth();
  const axiosSecure = useAxiosSecure();
  const navigate = useNavigate();
  const [allFood, menuLoading] = useMenuData();

  const { data: myBranch } = useQuery({
    queryKey: ["myBranch", user?.email],
    enabled:
      !authLoading && !!user?.email && !!localStorage.getItem("access-token"),
    queryFn: async () => {
      const res = await axiosSecure.get("/branches/my-branch");
      return res.data;
    },
  });

  const { data: coupons = [] } = useQuery({
    queryKey: ["adminCoupons", user?.email],
    enabled:
      !authLoading && !!user?.email && !!localStorage.getItem("access-token"),
    queryFn: async () => {
      const res = await axiosSecure.get("/coupons");
      return Array.isArray(res.data) ? res.data : [];
    },
  });

  const [category, setCategory] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [orderItems, setOrderItems] = useState([]);
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [orderType, setOrderType] = useState("dine-in");
  const [tableNumber, setTableNumber] = useState("");
  const [notes, setNotes] = useState("");
  const [couponCode, setCouponCode] = useState("");
  const [cashReceived, setCashReceived] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const branchId = myBranch?._id || null;

  const isSoldOut = (item) =>
    item.available === false ||
    (branchId &&
      Array.isArray(item.outOfStockBranches) &&
      item.outOfStockBranches.includes(branchId));

  const filteredMenu = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    return allFood.filter((item) => {
      const matchesCat = category === "all" || item.category === category;
      const matchesSearch =
        !q ||
        item.name?.toLowerCase().includes(q) ||
        item.recipe?.toLowerCase().includes(q);
      return matchesCat && matchesSearch;
    });
  }, [allFood, category, searchTerm]);

  const addItem = (item) => {
    if (isSoldOut(item)) {
      toast.warn(`${item.name} is sold out at this branch.`);
      return;
    }
    setOrderItems((prev) => {
      const existing = prev.find((i) => i.menuItemId === item._id);
      if (existing) {
        return prev.map((i) =>
          i.menuItemId === item._id
            ? { ...i, quantity: Math.min(50, i.quantity + 1) }
            : i,
        );
      }
      return [
        ...prev,
        {
          menuItemId: item._id,
          name: item.name,
          price: parseFloat(item.price || 0),
          image: item.image,
          quantity: 1,
        },
      ];
    });
  };

  const updateQty = (menuItemId, delta) => {
    setOrderItems((prev) =>
      prev
        .map((i) =>
          i.menuItemId === menuItemId
            ? { ...i, quantity: i.quantity + delta }
            : i,
        )
        .filter((i) => i.quantity > 0),
    );
  };

  const removeItem = (menuItemId) => {
    setOrderItems((prev) => prev.filter((i) => i.menuItemId !== menuItemId));
  };

  const subtotal = orderItems.reduce(
    (sum, i) => sum + i.price * i.quantity,
    0,
  );

  // Live preview discount from active coupons
  const matchedCoupon = useMemo(() => {
    const code = couponCode.trim().toUpperCase();
    if (!code) return null;
    const found = coupons.find((c) => c.code === code && c.active);
    if (!found) return null;
    if (found.expiresAt && new Date(found.expiresAt) < new Date()) return null;
    return found;
  }, [couponCode, coupons]);

  const discount = useMemo(() => {
    if (!matchedCoupon || subtotal <= 0) return 0;
    const raw =
      matchedCoupon.type === "percent"
        ? (subtotal * parseFloat(matchedCoupon.value || 0)) / 100
        : parseFloat(matchedCoupon.value || 0);
    return Math.min(raw, subtotal);
  }, [matchedCoupon, subtotal]);

  const grandTotal = Math.max(0, subtotal - discount);
  const parsedCash =
    cashReceived !== "" ? parseFloat(cashReceived) : grandTotal;
  const changeReturn =
    !Number.isNaN(parsedCash) && parsedCash >= grandTotal
      ? parsedCash - grandTotal
      : 0;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!customerName.trim() || !customerPhone.trim()) {
      toast.warn("Please enter customer name and phone number.");
      return;
    }
    if (orderItems.length === 0) {
      toast.warn("Please add at least one dish to the order.");
      return;
    }
    if (cashReceived !== "" && parseFloat(cashReceived) < grandTotal) {
      toast.warn(
        `Cash received must be at least ৳${grandTotal.toFixed(2)}.`,
      );
      return;
    }

    setSubmitting(true);
    try {
      const res = await axiosSecure.post("/orders/cash", {
        customerName: customerName.trim(),
        customerPhone: customerPhone.trim(),
        orderType,
        tableNumber: orderType === "dine-in" ? tableNumber.trim() : "",
        notes: notes.trim(),
        couponCode: matchedCoupon?.code || null,
        cashReceived:
          cashReceived !== "" ? parseFloat(cashReceived) : grandTotal,
        items: orderItems.map((i) => ({
          menuItemId: i.menuItemId,
          quantity: i.quantity,
        })),
      });

      if (res.data?.insertedId) {
        const result = await Swal.fire({
          icon: "success",
          title: "Cash Order Created!",
          html: `<p class="text-sm">Receipt ID: <strong>৳{res.data.transactionId}</strong></p>
                 <p class="text-sm mt-1">Total: <strong>৳${grandTotal.toFixed(2)}</strong> · Change: <strong>৳${changeReturn.toFixed(2)}</strong></p>`,
          showCancelButton: true,
          confirmButtonColor: "#D1A054",
          cancelButtonColor: "#6b7280",
          confirmButtonText: "View & Print Receipt",
          cancelButtonText: "New Order",
        });

        setOrderItems([]);
        setCustomerName("");
        setCustomerPhone("");
        setTableNumber("");
        setNotes("");
        setCouponCode("");
        setCashReceived("");

        if (result.isConfirmed) {
          navigate(`/dashboard/payment-history/${res.data.insertedId}`);
        }
      }
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Failed to place cash order.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="font-inter">
      <Helmet>
        <title>Counter Order (POS) | Admin - Nawab's Bistro</title>
      </Helmet>

      <SectionIntro
        title="Counter Order (POS)"
        subtitle={
          myBranch?.location
            ? `${myBranch.name} · ${myBranch.location}`
            : "Cash Payment & Walk-in Orders"
        }
      />

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 mt-6">
        {/* LEFT: Menu Selector */}
        <div className="xl:col-span-7 space-y-4">
          <div className="bg-white rounded-xl shadow p-4 space-y-3">
            <div className="relative">
              <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search dish by name..."
                className="input input-bordered input-sm w-full pl-9"
              />
            </div>

            <div className="flex flex-wrap gap-1.5">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`btn btn-xs capitalize ${
                    category === cat
                      ? "bg-[#D1A054] text-white border-none"
                      : "btn-ghost border border-gray-200"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {menuLoading ? (
            <Loading fullScreen={false} text="Loading menu..." />
          ) : filteredMenu.length === 0 ? (
            <p className="text-center text-gray-500 py-10 bg-white rounded-xl shadow">
              No matching menu items found.
            </p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 max-h-[600px] overflow-y-auto pr-1">
              {filteredMenu.map((item) => {
                const soldOut = isSoldOut(item);
                return (
                  <button
                    key={item._id}
                    type="button"
                    disabled={soldOut}
                    onClick={() => addItem(item)}
                    className={`bg-white rounded-xl shadow-sm border p-3 text-left flex flex-col gap-2 transition-all ${
                      soldOut
                        ? "opacity-50 cursor-not-allowed border-red-200"
                        : "hover:border-[#D1A054] hover:shadow-md active:scale-[0.98]"
                    }`}
                  >
                    <div className="relative h-28 w-full rounded-lg overflow-hidden bg-gray-100">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover"
                        loading="lazy"
                      />
                      {soldOut && (
                        <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
                          <span className="badge badge-xs badge-error text-white font-bold uppercase">
                            Sold Out
                          </span>
                        </div>
                      )}
                    </div>
                    <div className="min-w-0">
                      <p className="font-semibold text-sm text-gray-800 truncate">
                        {item.name}
                      </p>
                      <div className="flex justify-between items-center mt-0.5">
                        <span className="text-xs capitalize text-gray-500">
                          {item.category}
                        </span>
                        <span className="font-bold text-sm text-[#BB8506]">
                          ৳{parseFloat(item.price || 0).toFixed(2)}
                        </span>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* RIGHT: Customer Info + Bill + Cash Calculator */}
        <form
          onSubmit={handleSubmit}
          className="xl:col-span-5 bg-white rounded-xl shadow p-5 space-y-4 h-fit sticky top-4"
        >
          <h3 className="font-main font-bold text-lg text-gray-800 flex items-center gap-2 border-b pb-2">
            <FaCashRegister className="text-[#D1A054]" /> New Cash Order
          </h3>

          {/* Customer Info */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-semibold text-gray-600 block mb-1">
                Customer Name *
              </label>
              <input
                type="text"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder="Walk-in Customer"
                className="input input-bordered input-sm w-full"
                required
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-gray-600 block mb-1">
                Phone Number *
              </label>
              <input
                type="tel"
                value={customerPhone}
                onChange={(e) => setCustomerPhone(e.target.value)}
                placeholder="01XXXXXXXXX"
                className="input input-bordered input-sm w-full"
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-semibold text-gray-600 block mb-1">
                Order Type
              </label>
              <select
                value={orderType}
                onChange={(e) => setOrderType(e.target.value)}
                className="select select-bordered select-sm w-full"
              >
                <option value="dine-in">Dine-In</option>
                <option value="takeaway">Takeaway</option>
              </select>
            </div>
            {orderType === "dine-in" && (
              <div>
                <label className="text-xs font-semibold text-gray-600 block mb-1">
                  Table No.
                </label>
                <input
                  type="text"
                  value={tableNumber}
                  onChange={(e) => setTableNumber(e.target.value)}
                  placeholder="e.g. T-05"
                  className="input input-bordered input-sm w-full"
                />
              </div>
            )}
          </div>

          <input
            type="text"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Special note (optional)"
            className="input input-bordered input-sm w-full"
          />

          {/* Selected Order Items */}
          <div className="border-t pt-3">
            <p className="text-xs font-semibold uppercase text-gray-500 mb-2">
              Order Items ({orderItems.reduce((s, i) => s + i.quantity, 0)})
            </p>
            {orderItems.length === 0 ? (
              <p className="text-xs text-gray-400 text-center py-4 bg-gray-50 rounded-lg">
                Click any dish on the left to add it to this order.
              </p>
            ) : (
              <div className="space-y-2 max-h-52 overflow-y-auto pr-1">
                {orderItems.map((item) => (
                  <div
                    key={item.menuItemId}
                    className="flex items-center justify-between gap-2 bg-gray-50 rounded-lg p-2 text-sm"
                  >
                    <div className="min-w-0 flex-1">
                      <p className="font-medium text-gray-800 truncate">
                        {item.name}
                      </p>
                      <p className="text-[11px] text-gray-500">
                        ৳{item.price.toFixed(2)} each
                      </p>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => updateQty(item.menuItemId, -1)}
                        className="btn btn-circle btn-xs btn-outline border-gray-300"
                      >
                        <FiMinus size={11} />
                      </button>
                      <span className="font-bold w-5 text-center text-xs">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateQty(item.menuItemId, 1)}
                        className="btn btn-circle btn-xs btn-outline border-gray-300"
                      >
                        <FiPlus size={11} />
                      </button>
                      <button
                        type="button"
                        onClick={() => removeItem(item.menuItemId)}
                        className="btn btn-circle btn-xs btn-ghost text-red-500"
                        aria-label="Remove item"
                      >
                        <FiTrash2 size={13} />
                      </button>
                    </div>
                    <span className="font-semibold text-[#BB8506] text-xs w-14 text-right">
                      ৳{(item.price * item.quantity).toFixed(2)}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Optional Coupon */}
          <div>
            <input
              type="text"
              value={couponCode}
              onChange={(e) => setCouponCode(e.target.value.toUpperCase())}
              placeholder="Promo code (optional)"
              className="input input-bordered input-sm w-full uppercase"
            />
            {couponCode && !matchedCoupon && (
              <p className="text-[11px] text-red-500 mt-1">
                Invalid or inactive promo code
              </p>
            )}
            {matchedCoupon && (
              <p className="text-[11px] text-emerald-600 mt-1">
                Applied: {matchedCoupon.code} ({matchedCoupon.label})
              </p>
            )}
          </div>

          {/* Billing Summary */}
          <div className="bg-amber-50/70 border border-amber-200 rounded-lg p-3 space-y-1.5 text-sm">
            <div className="flex justify-between text-gray-600">
              <span>Subtotal</span>
              <span>৳{subtotal.toFixed(2)}</span>
            </div>
            {discount > 0 && (
              <div className="flex justify-between text-emerald-600">
                <span>Discount</span>
                <span>-৳{discount.toFixed(2)}</span>
              </div>
            )}
            <div className="flex justify-between font-bold text-base border-t border-amber-200 pt-1.5 text-[#BB8506]">
              <span>Grand Total</span>
              <span>৳{grandTotal.toFixed(2)}</span>
            </div>
          </div>

          {/* Cash Received & Change */}
          <div className="grid grid-cols-2 gap-3 items-center">
            <div>
              <label className="text-xs font-semibold text-gray-600 block mb-1">
                Cash Received (৳)
              </label>
              <input
                type="number"
                step="0.01"
                min="0"
                value={cashReceived}
                onChange={(e) => setCashReceived(e.target.value)}
                placeholder={grandTotal.toFixed(2)}
                className="input input-bordered input-sm w-full"
              />
            </div>
            <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-2 text-center">
              <p className="text-[11px] text-emerald-700 font-semibold uppercase">
                Change Return
              </p>
              <p className="text-lg font-bold text-emerald-700">
                ৳{changeReturn.toFixed(2)}
              </p>
            </div>
          </div>

          <button
            type="submit"
            disabled={submitting || orderItems.length === 0}
            className="btn w-full bg-[#D1A054] hover:bg-[#BB8506] text-white border-none inline-flex items-center gap-2 disabled:opacity-50"
          >
            <FaMoneyBillWave />
            {submitting
              ? "Creating Order..."
              : `Confirm Cash Order (৳${grandTotal.toFixed(2)})`}
          </button>
        </form>
      </div>
    </div>
  );
};

export default PosOrder;
