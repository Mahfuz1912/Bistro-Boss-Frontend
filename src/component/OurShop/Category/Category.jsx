import React, { useMemo, useState } from "react";
import { Tab, Tabs, TabList, TabPanel } from "react-tabs";
import "react-tabs/style/react-tabs.css";
import { useNavigate, useParams } from "react-router-dom";
import { FiSearch } from "react-icons/fi";
import SingleProduct from "./SingleProduct";
import { useMenuData } from "../../../hooks/useMenuData";
import Loading from "../../Loading/Loading";

const CATEGORIES = ["salad", "pizza", "soup", "dessert", "drinks", "offered"];
const ITEMS_PER_PAGE = 6;

const Category = () => {
  const { category } = useParams();
  const navigate = useNavigate();
  const tabIndex = Math.max(0, CATEGORIES.indexOf(category));
  const [allFood, loading] = useMenuData();
  const [searchTerm, setSearchTerm] = useState("");
  const [sortOrder, setSortOrder] = useState("default");
  const [currentPage, setCurrentPage] = useState(1);

  const activeCategory = CATEGORIES[tabIndex];

  const filteredItems = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();
    let list = allFood.filter((item) => item.category === activeCategory);
    if (query) {
      list = list.filter(
        (item) =>
          item.name?.toLowerCase().includes(query) ||
          item.recipe?.toLowerCase().includes(query),
      );
    }
    if (sortOrder === "low-high") {
      list = [...list].sort(
        (a, b) => parseFloat(a.price || 0) - parseFloat(b.price || 0),
      );
    } else if (sortOrder === "high-low") {
      list = [...list].sort(
        (a, b) => parseFloat(b.price || 0) - parseFloat(a.price || 0),
      );
    }
    return list;
  }, [allFood, activeCategory, searchTerm, sortOrder]);

  const totalPages = Math.max(1, Math.ceil(filteredItems.length / ITEMS_PER_PAGE));
  const safePage = Math.min(currentPage, totalPages);
  const paginatedItems = filteredItems.slice(
    (safePage - 1) * ITEMS_PER_PAGE,
    safePage * ITEMS_PER_PAGE,
  );

  if (loading) {
    return <Loading fullScreen={false} text="Loading menu items..." />;
  }

  return (
    <div className="max-w-7xl mx-auto px-4">
      <Tabs
        selectedIndex={tabIndex}
        onSelect={(index) => {
          setCurrentPage(1);
          navigate(`/our-shop/${CATEGORIES[index]}`);
        }}
        className="w-full"
      >
        <TabList className="text-base sm:text-xl font-semibold uppercase border-b-2 border-gray-200 flex flex-wrap justify-center gap-3 sm:gap-8 mb-8 pb-2">
          {CATEGORIES.map((cat) => (
            <Tab
              key={cat}
              className="cursor-pointer px-3 py-2 text-gray-600 hover:text-[#BB8506] outline-none transition-colors"
              selectedClassName="text-[#BB8506] border-b-4 border-[#BB8506]"
            >
              {cat}
            </Tab>
          ))}
        </TabList>

        {/* Search & Sort Controls */}
        <div className="flex flex-col sm:flex-row justify-between items-stretch sm:items-center gap-4 mb-8 font-inter">
          <div className="relative flex-1 max-w-md">
            <FiSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setCurrentPage(1);
              }}
              placeholder={`Search ${activeCategory}...`}
              className="input input-bordered w-full pl-10 bg-white focus:outline-none focus:ring-2 focus:ring-[#D1A054]"
            />
          </div>

          <select
            value={sortOrder}
            onChange={(e) => {
              setSortOrder(e.target.value);
              setCurrentPage(1);
            }}
            className="select select-bordered bg-white w-full sm:w-52"
            aria-label="Sort dishes by price"
          >
            <option value="default">Sort: Featured</option>
            <option value="low-high">Price: Low to High</option>
            <option value="high-low">Price: High to Low</option>
          </select>
        </div>

        {CATEGORIES.map((cat) => (
          <TabPanel key={cat}>
            {filteredItems.length === 0 ? (
              <p className="text-center text-gray-500 py-16 text-lg font-inter">
                No dishes match your filter in this category.
              </p>
            ) : (
              <>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 justify-items-center my-8">
                  {paginatedItems.map((item) => (
                    <SingleProduct key={item._id} item={item} />
                  ))}
                </div>

                {/* Pagination */}
                {totalPages > 1 && (
                  <div className="flex justify-center items-center gap-2 mt-8 mb-12 font-inter">
                    <button
                      type="button"
                      disabled={safePage === 1}
                      onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                      className="btn btn-sm btn-outline border-[#D1A054] text-[#BB8506] disabled:opacity-40"
                    >
                      Prev
                    </button>
                    {Array.from({ length: totalPages }, (_, idx) => idx + 1).map(
                      (pageNum) => (
                        <button
                          key={pageNum}
                          type="button"
                          onClick={() => setCurrentPage(pageNum)}
                          className={`btn btn-sm ${
                            safePage === pageNum
                              ? "bg-[#D1A054] text-white border-none"
                              : "btn-ghost"
                          }`}
                        >
                          {pageNum}
                        </button>
                      ),
                    )}
                    <button
                      type="button"
                      disabled={safePage === totalPages}
                      onClick={() =>
                        setCurrentPage((p) => Math.min(totalPages, p + 1))
                      }
                      className="btn btn-sm btn-outline border-[#D1A054] text-[#BB8506] disabled:opacity-40"
                    >
                      Next
                    </button>
                  </div>
                )}
              </>
            )}
          </TabPanel>
        ))}
      </Tabs>
    </div>
  );
};

export default Category;
