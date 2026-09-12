"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import { Product, Category } from "@/types";
import ProductCard from "@/components/ProductCard";

interface ProductCatalogueProps {
  products: Product[];
  categories: Category[];
  promoImageUrl?: string;
}

const ITEMS_PER_PAGE = 12;

export default function ProductCatalogue({
  products,
  categories,
  promoImageUrl,
}: ProductCatalogueProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategoryId, setSelectedCategoryId] = useState<string>("all");
  const [currentPage, setCurrentPage] = useState(1);

  // Promotional image for 50/50 box
  const resolvedPromoImage =
    promoImageUrl ||
    products.find((p) => p.product_images && p.product_images.length > 0)?.product_images?.[0]?.image_url;
    (products.find((p) => p.product_images && p.product_images.length > 0)?.product_images?.[0]?.image_url) ||
    "/running.jpg";

  // Filtered products calculation
  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      // Category filter
      if (selectedCategoryId !== "all") {
        const prodCatId =
          product.category?.id ||
          product.categories?.id ||
          (product as unknown as { category_id?: string }).category_id;
        const prodCatSlug =
          product.category?.slug || product.categories?.slug;

        const matchesId = prodCatId === selectedCategoryId;
        const matchesSlug = prodCatSlug === selectedCategoryId;

        if (!matchesId && !matchesSlug) {
          return false;
        }
      }

      // Search query filter
      if (searchQuery.trim() !== "") {
        const query = searchQuery.toLowerCase();
        const matchesName = product.name.toLowerCase().includes(query);
        const matchesDesc = product.description?.toLowerCase().includes(query);
        if (!matchesName && !matchesDesc) {
          return false;
        }
      }

      return true;
    });
  }, [products, selectedCategoryId, searchQuery]);

  // Reset page when filter changes
  const handleCategoryChange = (catId: string) => {
    setSelectedCategoryId(catId);
    setCurrentPage(1);
  };

  const handleSearchChange = (query: string) => {
    setSearchQuery(query);
    setCurrentPage(1);
  };

  // Pagination slice
  const totalPages = Math.ceil(filteredProducts.length / ITEMS_PER_PAGE);
  const displayedProducts = useMemo(() => {
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    return filteredProducts.slice(startIndex, startIndex + ITEMS_PER_PAGE);
  }, [filteredProducts, currentPage]);

  const clearFilters = () => {
    setSearchQuery("");
    setSelectedCategoryId("all");
    setCurrentPage(1);
  };

  return (
    <section className="w-full mt-[48px] md:mt-[72px]" id="catalogue">

      {/* Filter and Search Bar Row */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pb-4 border-b border-smoke">
        {/* Category Filter Tabs */}
        <div className="flex items-center gap-6 overflow-x-auto no-scrollbar py-1">
          <button
            onClick={() => handleCategoryChange("all")}
            type="button"
            className={`text-[13px] font-regular transition-colors pb-1 uppercase tracking-wider ${
              selectedCategoryId === "all"
                ? "text-carbon border-b border-carbon"
                : "text-graphite hover:text-carbon"
            }`}
          >
            All Pieces
          </button>
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => handleCategoryChange(cat.id)}
              type="button"
              className={`text-[13px] font-regular transition-colors pb-1 uppercase tracking-wider whitespace-nowrap ${
                selectedCategoryId === cat.id
                  ? "text-carbon border-b border-carbon"
                  : "text-graphite hover:text-carbon"
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Minimal Underline Search Input */}
        <div className="w-full md:w-[120px] md:ml-4 md:mt-0 order-last md:order-none">
          <div className="flex items-center border-b border-ash-gray focus-within:border-carbon transition-colors pb-1.5 pt-0.5">
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="text-ash-gray mr-2.5 flex-shrink-0"
              aria-hidden="true"
            >
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => handleSearchChange(e.target.value)}
              placeholder="Search pieces..."
              className="flex-1 min-w-0 bg-transparent text-[13px] text-carbon placeholder:text-ash-gray outline-none border-none p-0 focus:ring-0 focus:outline-none"
              aria-label="Search catalogue"
            />
            {searchQuery && (
              <button
                onClick={() => handleSearchChange("")}
                className="text-[11px] uppercase tracking-wider text-graphite hover:text-carbon ml-2 flex-shrink-0 transition-colors"
                aria-label="Clear search"
              >
                Clear
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Item Counter */}
      <div className="flex items-center justify-between py-4 text-[13px] text-graphite">
        <span>
          {filteredProducts.length} {filteredProducts.length === 1 ? "piece" : "pieces"}
        </span>
        {(selectedCategoryId !== "all" || searchQuery) && (
          <button
            onClick={clearFilters}
            className="text-carbon underline underline-offset-4 hover:opacity-70 transition-opacity"
          >
            Reset filters
          </button>
        )}
      </div>

      {/* Product Grid or Empty State */}
      {displayedProducts.length > 0 ? (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-x-[24px] gap-y-[40px] mt-4">
          {displayedProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="py-[72px] text-center">
          <p className="text-[15px] text-graphite font-regular">
            No pieces found matching your criteria.
          </p>
          <button
            onClick={clearFilters}
            className="mt-4 text-[13px] text-carbon underline underline-offset-4 hover:opacity-70"
          >
            Show all pieces
          </button>
        </div>
      )}

      {/* Minimalist Pagination */}
      {totalPages > 1 && (
        <nav
          aria-label="Catalogue pagination"
          className="mt-[56px] pt-[24px] border-t border-smoke flex items-center justify-between text-[13px]"
        >
          <button
            onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
            disabled={currentPage === 1}
            className="text-carbon uppercase tracking-wider disabled:text-ash-gray disabled:cursor-not-allowed hover:underline underline-offset-4"
          >
            Previous
          </button>

          <span className="text-graphite">
            Page {currentPage} of {totalPages}
          </span>

          <button
            onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
            disabled={currentPage === totalPages}
            className="text-carbon uppercase tracking-wider disabled:text-ash-gray disabled:cursor-not-allowed hover:underline underline-offset-4"
          >
            Next
          </button>
        </nav>
      )}

      {/* Two Wide Box (50/50 Width with display: flex) */}
      <div className="mt-[56px] md:mt-[80px] w-full flex flex-col md:flex-row items-stretch border border-smoke bg-paper overflow-hidden">
        {/* Left Column: Image (50% via flex-1 / md:w-1/2) */}
        <div className="w-full md:w-1/2 flex-1 relative aspect-[4/3] md:aspect-auto min-h-[320px] md:min-h-[440px] bg-stone overflow-hidden border-b md:border-b-0 md:border-r border-smoke">
          <Image
            src="/running.jpg"
            alt="HUNDREDS of New lower prices!"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover transition-transform duration-700 hover:scale-[1.02]"
          />
        </div>

        {/* Right Column: Editorial Architecture (50% via flex-1 / md:w-1/2) */}
        <div className="w-full md:w-1/2 flex-1 flex flex-col justify-between p-8 sm:p-10 md:p-14 lg:p-16 bg-paper relative">
          {/* Top Editorial Annotation */}
          <div className="flex items-center justify-between pb-6 border-b border-smoke text-[11px] font-regular tracking-[0.2em] text-graphite uppercase">
            <span>EQUALS</span>
            <span>Collection Note &middot; 01</span>
          </div>

          {/* Central Typographic Statement */}
          <div className="my-auto py-8 md:py-10">
            <h2 className="font-sans text-[28px] sm:text-[36px] lg:text-[44px] font-bold text-carbon leading-[1.08] tracking-[-0.03em] uppercase mb-4 text-balance">
              You can now run with full confidence
            </h2>
            <p className="text-[14px] text-graphite leading-[1.6] max-w-[390px] font-regular">
              It’s more affordable than ever to look stylish while in high focus
            </p>
          </div>

          {/* Bottom Action & Status Strip */}
          <div className="pt-6 border-t border-smoke flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <button
              type="button"
              onClick={() => {
                clearFilters();
                const el = document.getElementById("catalogue");
                el?.scrollIntoView({ behavior: "smooth" });
              }}
              className="group inline-flex items-center justify-center gap-3 px-8 py-3.5 bg-carbon text-paper text-[13px] uppercase tracking-widest font-regular hover:bg-carbon/85 active:scale-[0.99] transition-all focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-carbon focus-visible:ring-offset-2"
            >
              <span>shop now</span>
              <span className="transition-transform duration-300 group-hover:translate-x-1.5" aria-hidden="true">
                &rarr;
              </span>
            </button>
            <div className="flex items-center gap-2 text-[11px] tracking-wider text-ash-gray uppercase font-regular">
              <span className="inline-block w-1.5 h-1.5 bg-carbon/50" />
              <span>Direct Ordering Available</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

