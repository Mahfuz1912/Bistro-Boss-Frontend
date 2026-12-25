import React, { useState } from "react";
import { FiX, FiMinus, FiPlus, FiHeart, FiShoppingCart } from "react-icons/fi";
import { FaHeart } from "react-icons/fa";

const DishDetailsModal = ({
  item,
  isOpen,
  isSoldOut = false,
  onClose,
  onAddToCart,
  isWishlisted,
  onToggleWishlist,
}) => {
  const [quantity, setQuantity] = useState(1);

  if (!isOpen || !item) return null;

  const handleAdd = () => {
    onAddToCart(item, quantity);
    setQuantity(1);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="dish-modal-title"
    >
      <div
        className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full overflow-hidden grid grid-cols-1 md:grid-cols-2 relative font-inter"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="btn btn-circle btn-sm btn-ghost absolute top-3 right-3 z-10 bg-white/90 hover:bg-white shadow"
          aria-label="Close dish details"
        >
          <FiX size={18} />
        </button>

        {/* Image */}
        <div className="relative h-64 md:h-auto bg-gray-100">
          <img
            src={item.image}
            alt={item.name}
            className="w-full h-full object-cover"
          />
          {item.category && (
            <span className="badge bg-black/80 text-white border-none uppercase text-xs absolute top-3 left-3">
              {item.category}
            </span>
          )}
        </div>

        {/* Details */}
        <div className="p-6 flex flex-col justify-between gap-4">
          <div>
            <h2
              id="dish-modal-title"
              className="text-2xl font-bold font-main text-gray-900 mb-2"
            >
              {item.name}
            </h2>
            <p className="text-2xl font-bold text-[#BB8506] mb-4">
              ${parseFloat(item.price || 0).toFixed(2)}
            </p>
            <p className="text-gray-600 text-sm leading-relaxed">
              {item.recipe}
            </p>
          </div>

          <div className="space-y-4">
            {/* Quantity picker */}
            <div className="flex items-center justify-between border-t pt-4">
              <span className="text-sm font-semibold text-gray-700">
                Quantity
              </span>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="btn btn-circle btn-xs btn-outline border-gray-300"
                  aria-label="Decrease quantity"
                >
                  <FiMinus />
                </button>
                <span className="font-bold text-lg w-6 text-center">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.min(20, q + 1))}
                  className="btn btn-circle btn-xs btn-outline border-gray-300"
                  aria-label="Increase quantity"
                >
                  <FiPlus />
                </button>
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-3">
              <button
                type="button"
                disabled={isSoldOut || item.available === false}
                onClick={handleAdd}
                className="btn flex-1 bg-[#D1A054] hover:bg-[#BB8506] text-white border-none inline-flex items-center gap-2 disabled:opacity-50"
              >
                <FiShoppingCart />
                {isSoldOut || item.available === false
                  ? "Sold Out"
                  : `Add $${(parseFloat(item.price || 0) * quantity).toFixed(2)}`}
              </button>
              <button
                type="button"
                onClick={() => onToggleWishlist(item)}
                className="btn btn-square btn-outline border-[#D1A054] text-[#BB8506] hover:bg-amber-50"
                aria-label={
                  isWishlisted ? "Remove from wishlist" : "Add to wishlist"
                }
              >
                {isWishlisted ? (
                  <FaHeart className="text-red-500" size={18} />
                ) : (
                  <FiHeart size={18} />
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DishDetailsModal;
