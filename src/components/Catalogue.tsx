"use client";

import { useState, useMemo, useEffect } from "react";
import {
  Heart,
  SlidersHorizontal,
  Search,
  Sparkles,
  X,
  ShieldCheck,
  Award,
  Truck,
  Check,
  Phone,
  Eye,
  MessageCircle,
} from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { useAuth } from "@/providers/AuthProvider";
import { wishlistService } from "@/services/wishlistService";
import { products, categories, metalTypes } from "@/data/catalogueData";

export default function Catalogue() {
  const { requireAuth } = useAuth();
  const [showFilters, setShowFilters] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [debouncedSearchQuery, setDebouncedSearchQuery] = useState("");
  const [selectedMetals, setSelectedMetals] = useState<string>("All");
  const [selectedWeight, setSelectedWeight] = useState("All Weights");
  const [selectedStyle, setSelectedStyle] = useState("All");
  const [selectedMetalColor, setSelectedMetalColor] = useState("All");
  const [selectedAgeGroup, setSelectedAgeGroup] = useState("All");
  const [selectedGender, setSelectedGender] = useState("All");

  // Wishlist state (set of product IDs)
  const [wishlist, setWishlist] = useState<Set<number>>(new Set());

  // Product modal / popup state
  const [viewproduct, setViewProduct] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<any>(null);
  const [activeImageIndex, setActiveImageIndex] = useState<number>(0);

  // Enquiry form state inside modal
  const [showEnquiry, setShowEnquiry] = useState(false);
  const [enquiryName, setEnquiryName] = useState("");
  const [enquiryPhone, setEnquiryPhone] = useState("");
  const [enquirySubmitting, setEnquirySubmitting] = useState(false);
  const [enquirySuccess, setEnquirySuccess] = useState(false);
  const [enquiryError, setEnquiryError] = useState("");

  useEffect(() => {
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      const catParam = params.get("category");
      if (catParam) {
        setSelectedCategory(catParam.toLowerCase());
      }
    }
  }, []);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedSearchQuery(searchQuery);
    }, 300);
    return () => {
      clearTimeout(handler);
    };
  }, [searchQuery]);

  // Submit Enquiry API function
  // Backend: POST http://localhost:3005/api/v1/enquiry
  // Table: enquiries(id, customer_name, phone_number, product_id, product_name, product_sku, created_at)
  const handleSubmitEnquiry = async () => {
    if (!enquiryName.trim()) {
      setEnquiryError("Please enter your name.");
      return;
    }
    if (!/^[6-9]\d{9}$/.test(enquiryPhone.trim())) {
      setEnquiryError("Please enter a valid 10-digit Indian mobile number.");
      return;
    }
    setEnquiryError("");
    setEnquirySubmitting(true);
    try {
      const res = await fetch("http://localhost:3005/api/v1/enquiry", {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customer_name: enquiryName.trim(),
          phone_number: enquiryPhone.trim(),
          product_id: selectedProduct?.id,
          product_name: selectedProduct?.name,
          product_sku: selectedProduct?.sku,
        }),
      });
      if (!res.ok) throw new Error("Failed to submit enquiry");
      setEnquirySuccess(true);
      setEnquiryName("");
      setEnquiryPhone("");
      setTimeout(() => {
        setEnquirySuccess(false);
        setShowEnquiry(false);
      }, 3000);
    } catch (err) {
      setEnquiryError("Something went wrong. Please try again.");
    } finally {
      setEnquirySubmitting(false);
    }
  };

  useEffect(() => {
    const fetchWishlist = async () => {
      try {
        const res = await wishlistService.getWishlist();
        if (res.ok) {
          const data = await res.json();
          const id = data.data.map((item: any) => item.id);
          setWishlist(new Set(id || []));
        }
      } catch (err) {
        console.error("Failed to fetch wishlist", err);
      }
    };
    fetchWishlist();
  }, []);

  const handleToggleWishlist = async (productId: number) => {
    const product = products.find((p) => p.id === productId);

    if (!product) {
      console.error("Product not found");
      return;
    }

    // Optimistic update
    setWishlist((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(productId)) {
        newSet.delete(productId);
      } else {
        newSet.add(productId);
      }
      return newSet;
    });

    try {
      const data = await wishlistService.toggleWishlist(productId, product);

      if (!data.success) {
        setWishlist((prev) => {
          const newSet = new Set(prev);
          if (newSet.has(productId)) {
            newSet.delete(productId);
          } else {
            newSet.add(productId);
          }
          return newSet;
        });
      }
    } catch (err) {
      console.error("Failed to toggle wishlist", err);
      // Revert optimistic update
      setWishlist((prev) => {
        const newSet = new Set(prev);
        if (newSet.has(productId)) {
          newSet.delete(productId);
        } else {
          newSet.add(productId);
        }
        return newSet;
      });
    }
  };



  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesCategory =
        selectedCategory === "all" || product.category.toLowerCase() === selectedCategory;

      const matchesSearch = product.name
        .toLowerCase()
        .includes(debouncedSearchQuery.toLowerCase());

      const matchesMetal = selectedMetals === "All" || selectedMetals.includes(product.metal);

      let matchesWeight = true;
      if (selectedWeight !== "All Weights") {
        const weightVal = parseFloat(product.weight);
        if (selectedWeight === "0-5g") matchesWeight = weightVal >= 0 && weightVal <= 5;
        else if (selectedWeight === "5-10g") matchesWeight = weightVal > 5 && weightVal <= 10;
        else if (selectedWeight === "10-20g") matchesWeight = weightVal > 10 && weightVal <= 20;
        else if (selectedWeight === "20g+") matchesWeight = weightVal > 20;
      }

      const matchesStyle = selectedStyle === "All" || product.style === selectedStyle;
      const matchesMetalColor =
        selectedMetalColor === "All" || product.metalColor === selectedMetalColor;
      const matchesAgeGroup = selectedAgeGroup === "All" || product.ageGroup === selectedAgeGroup;
      const matchesGender = selectedGender === "All" || product.gender === selectedGender;

      return (
        matchesCategory &&
        matchesSearch &&
        matchesMetal &&
        matchesWeight &&
        matchesStyle &&
        matchesMetalColor &&
        matchesAgeGroup &&
        matchesGender
      );
    });
  }, [
    selectedCategory,
    debouncedSearchQuery,
    selectedMetals,
    selectedWeight,
    selectedStyle,
    selectedMetalColor,
    selectedAgeGroup,
    selectedGender,
  ]);

  const activeFilters = (() => {
    const filters: { label: string; onRemove: () => void }[] = [];

    if (selectedCategory !== "all")
      filters.push({
        label: `Category: ${selectedCategory.charAt(0).toUpperCase() + selectedCategory.slice(1)}`,
        onRemove: () => setSelectedCategory("all"),
      });
    if (selectedMetals !== "All")
      filters.push({ label: `Metal: ${selectedMetals}`, onRemove: () => setSelectedMetals("All") });
    if (selectedAgeGroup !== "All")
      filters.push({ label: `Age: ${selectedAgeGroup}`, onRemove: () => setSelectedAgeGroup("All") });
    if (selectedGender !== "All")
      filters.push({ label: `Gender: ${selectedGender}`, onRemove: () => setSelectedGender("All") });
    if (selectedWeight !== "All Weights")
      filters.push({ label: `Weight: ${selectedWeight}`, onRemove: () => setSelectedWeight("All Weights") });
    if (selectedStyle !== "All")
      filters.push({ label: `Style: ${selectedStyle}`, onRemove: () => setSelectedStyle("All") });
    if (selectedMetalColor !== "All")
      filters.push({ label: `Color: ${selectedMetalColor}`, onRemove: () => setSelectedMetalColor("All") });
    if (debouncedSearchQuery)
      filters.push({
        label: `Search: "${debouncedSearchQuery}"`,
        onRemove: () => {
          setSearchQuery("");
          setDebouncedSearchQuery("");
        },
      });

    return filters;
  })();

  const clearAllFilters = () => {
    setSelectedCategory("all");
    setSelectedMetals("All");
    setSelectedAgeGroup("All");
    setSelectedGender("All");
    setSelectedWeight("All Weights");
    setSelectedStyle("All");
    setSelectedMetalColor("All");
    setSearchQuery("");
    setDebouncedSearchQuery("");
  };

  const shopWhatsappNumber = "919533942594";

  return (
    <div className="min-h-screen overflow-x-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        {/* Header */}
        <div className="mb-6 sm:mb-8">
          <h1 className="font-bold text-3xl sm:text-4xl lg:text-5xl text-[var(--brand-maroon)] mb-2 sm:mb-3 font-serif">
            Our Collections
          </h1>
          <p className="text-sm sm:text-lg text-[var(--brand-maroon)]/70">
            Explore our exquisite range of handcrafted jewellery with certified purity
          </p>
        </div>

        {/* Search / Filter Bar */}
        <div className="bg-white rounded-2xl p-3 sm:p-4 shadow-md mb-6 sm:mb-8 flex flex-wrap items-center gap-3 sm:gap-4 z-20 border border-[var(--brand-maroon)]/10">
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="lg:hidden flex items-center justify-center space-x-2 px-4 py-2 bg-[var(--brand-maroon)] text-white rounded-xl hover:bg-[var(--brand-maroon)]/90 transition-colors shrink-0 cursor-pointer"
          >
            <SlidersHorizontal className="w-4 h-4" />
            <span className="font-semibold text-sm">Filters</span>
          </button>

          <div className="flex-1 min-w-0 order-3 lg:order-none basis-full sm:basis-auto sm:max-w-md">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[var(--brand-maroon)]/40" />
              <input
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-[var(--brand-ivory)]/50 border border-[var(--brand-maroon)]/20 rounded-xl text-[var(--brand-maroon)] focus:outline-none focus:ring-2 focus:ring-[var(--brand-gold-1)] placeholder-[var(--brand-maroon)]/50 text-sm"
              />
            </div>
          </div>

          <div className="text-sm sm:text-base text-[var(--brand-maroon)]/70 ml-auto lg:ml-0 shrink-0">
            Showing{" "}
            <span className="font-semibold text-[var(--brand-maroon)]">{filteredProducts.length}</span>{" "}
            products
          </div>
        </div>

        <div className="grid lg:grid-cols-4 gap-6 lg:gap-8">
          {/* Sidebar Filters */}
          <div className="lg:col-span-1">
            {/* Mobile backdrop */}
            {showFilters && (
              <div
                className="lg:hidden fixed inset-0 bg-black/50 z-40"
                onClick={() => setShowFilters(false)}
              />
            )}
            <div
              className={`
                fixed inset-y-0 left-0 z-50 w-[85%] max-w-xs overflow-y-auto transition-transform duration-300 ease-out
                lg:static lg:z-auto lg:w-auto lg:max-w-none lg:translate-x-0 lg:sticky lg:top-30 lg:overflow-visible
                ${showFilters ? "translate-x-0" : "-translate-x-full"}
                bg-white p-5 sm:p-6 shadow-lg lg:rounded-2xl border border-[var(--brand-maroon)]/10
              `}
            >
              <div className="flex items-center justify-between mb-4 lg:hidden">
                <h3 className="font-semibold text-lg text-[var(--brand-maroon)]">Filters</h3>
                <button
                  onClick={() => setShowFilters(false)}
                  className="w-8 h-8 rounded-full bg-[var(--brand-ivory)]/60 flex items-center justify-center text-[var(--brand-maroon)] cursor-pointer"
                  aria-label="Close filters"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Metal Type */}
              <div className="mb-6 sm:mb-8">
                <h3 className="font-semibold text-lg sm:text-xl text-[var(--brand-maroon)] mb-3 sm:mb-4 font-serif">
                  Metal Type
                </h3>
                <div className="space-y-2">
                  {metalTypes.map((metal) => (
                    <label key={metal} className="flex items-center space-x-3 cursor-pointer group">
                      <input
                        type="radio"
                        checked={selectedMetals.includes(metal)}
                        onChange={() => setSelectedMetals(metal)}
                        className="w-4 h-4 text-[var(--brand-maroon)] rounded focus:ring-[var(--brand-gold-1)]"
                      />
                      <span className="text-sm sm:text-base text-[var(--brand-maroon)]/70 group-hover:text-[var(--brand-maroon)] transition-colors">
                        {metal}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Weight Range */}
              <div>
                <h3 className="font-semibold text-lg sm:text-xl text-[var(--brand-maroon)] mb-3 sm:mb-4 font-serif">
                  Weight
                </h3>
                <select
                  value={selectedWeight}
                  onChange={(e) => setSelectedWeight(e.target.value)}
                  className="w-full px-4 py-2 bg-[var(--brand-ivory)]/50 border border-[var(--brand-maroon)]/20 rounded-xl text-[var(--brand-maroon)] focus:outline-none focus:ring-2 focus:ring-[var(--brand-gold-1)] text-sm"
                >
                  <option value="All Weights">All Weights</option>
                  <option value="0-5g">0-5g</option>
                  <option value="5-10g">5-10g</option>
                  <option value="10-20g">10-20g</option>
                  <option value="20g+">20g+</option>
                </select>
              </div>

              <button
                onClick={() => setShowFilters(false)}
                className="lg:hidden w-full mt-6 py-3 rounded-xl bg-[var(--brand-maroon)] text-white font-semibold text-sm cursor-pointer sticky bottom-0 shadow-md"
              >
                Apply Filters
              </button>
            </div>
          </div>

          {/* Product Grid */}
          <div className="lg:col-span-3 min-w-0">
            {/* Category pill bar */}
            <div className="rounded-full z-30 bg-white overflow-hidden shadow-sm border border-[var(--brand-maroon)]/10">
              <div className="px-1 py-1">
                <div className="flex gap-1 overflow-x-auto scrollbar-hide p-2">
                  {categories.map((category) => (
                    <button
                      key={category}
                      onClick={() => setSelectedCategory(category.toLocaleLowerCase())}
                      className={`
                        whitespace-nowrap
                        rounded-full
                        px-4 sm:px-6
                        py-2 sm:py-2.5
                        text-xs sm:text-sm
                        font-medium
                        transition-all
                        duration-300
                        border
                        cursor-pointer
                        ${selectedCategory === category.toLowerCase()
                          ? "bg-[var(--brand-gold-1)] border-[var(--brand-gold-1)] text-[var(--brand-maroon)] shadow-md scale-105"
                          : "bg-white border-[var(--brand-maroon)]/10 text-[var(--brand-maroon)]/70 hover:border-[var(--brand-gold-1)] hover:bg-[var(--brand-gold-2)]/20"
                        }
                      `}
                    >
                      {category}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Active Filters Banner */}
            {activeFilters.length > 0 && (
              <div className="flex flex-wrap items-center gap-2 mt-3 mb-1 px-3 py-2.5 rounded-xl bg-[var(--brand-ivory)]/60 border border-[var(--brand-maroon)]/10">
                <span className="text-xs font-semibold text-[var(--brand-maroon)]/50 uppercase tracking-wider shrink-0 basis-full sm:basis-auto">
                  Active filters:
                </span>
                {activeFilters.map((f) => (
                  <button
                    key={f.label}
                    onClick={f.onRemove}
                    className="inline-flex items-center gap-1.5 pl-3 pr-2 py-1 rounded-full bg-[var(--brand-maroon)] text-[var(--brand-gold-1)] text-xs font-semibold hover:bg-[var(--brand-maroon)]/80 transition-all cursor-pointer group"
                  >
                    {f.label}
                    <span className="w-4 h-4 rounded-full bg-white/20 group-hover:bg-white/30 flex items-center justify-center transition-colors">
                      <X className="w-2.5 h-2.5 text-white" />
                    </span>
                  </button>
                ))}
                <button
                  onClick={clearAllFilters}
                  className="ml-auto text-xs font-semibold text-[var(--brand-maroon)]/50 hover:text-[var(--brand-maroon)] transition-colors cursor-pointer underline underline-offset-2 shrink-0"
                >
                  Clear all
                </button>
              </div>
            )}

            {/* Product Grid — Clickable Cards */}
            <div className="grid grid-cols-2 sm:grid-cols-2 xl:grid-cols-3 gap-3 sm:gap-6 mt-4">
              {filteredProducts.map((product) => (
                <div
                  key={product.id}
                  onClick={() => {
                    setSelectedProduct(product);
                    setActiveImageIndex(0);
                    setShowEnquiry(false);
                    setViewProduct(true);
                  }}
                  className="bg-white rounded-xl sm:rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 group flex flex-col min-w-0 border border-[var(--brand-maroon)]/10 cursor-pointer"
                >
                  <div className="relative aspect-square overflow-hidden bg-[#faf7f2]">
                    <ImageWithFallback
                      src={product?.image}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />

                    {/* Wishlist Button */}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        requireAuth(
                          () => handleToggleWishlist(product.id),
                          "Sign in to add this item to your wishlist"
                        );
                      }}
                      className="absolute top-2 right-2 sm:top-4 sm:right-4 w-8 h-8 sm:w-10 sm:h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white transition-all group/heart cursor-pointer z-10 shadow-md"
                      aria-label="Toggle Wishlist"
                    >
                      <Heart
                        className={`w-4 h-4 sm:w-5 sm:h-5 transition-all ${wishlist.has(product.id)
                          ? "fill-red-500 text-red-500"
                          : "text-[var(--brand-maroon)] group-hover/heart:fill-red-500 group-hover/heart:text-red-500"
                          }`}
                      />
                    </button>

                    {/* Popular Badge */}
                    {product.popular && (
                      <div className="absolute top-2 left-2 sm:top-4 sm:left-4 bg-[var(--brand-gold-1)] text-[var(--brand-maroon)] px-2 sm:px-3 py-1 sm:py-1.5 rounded-lg font-semibold text-[10px] sm:text-xs tracking-wider uppercase flex items-center gap-1 sm:gap-1.5 shadow-md z-10">
                        <Sparkles className="w-3 h-3 sm:w-3.5 sm:h-3.5 fill-[var(--brand-maroon)] text-[var(--brand-maroon)]" />
                        Popular
                      </div>
                    )}

                    {/* Hover Quick View Button */}
                    <div className="absolute inset-0 bg-black/25 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center p-2 pointer-events-none">
                      <span className="bg-white/95 backdrop-blur-md text-[var(--brand-maroon)] px-4 py-2 rounded-full font-semibold text-xs sm:text-sm shadow-xl transform translate-y-3 group-hover:translate-y-0 transition-all duration-300 flex items-center gap-2 border border-[var(--brand-gold-1)]/30">
                        <Eye className="w-4 h-4 text-[var(--brand-gold-1)]" /> Quick View
                      </span>
                    </div>
                  </div>

                  <div className="p-3 sm:p-5 flex flex-col flex-1 min-w-0 justify-between">
                    <div>
                      <h3 className="font-semibold text-sm sm:text-lg text-[var(--brand-maroon)] mb-1 group-hover:text-[var(--brand-gold-1)] transition-colors duration-300 line-clamp-2">
                        {product.name}
                      </h3>
                      <p className="text-xs text-[var(--brand-maroon)]/60 mb-2 truncate">
                        {product.metal} {product.weight ? `• ${product.weight}` : ""}
                      </p>
                    </div>

                    <div className="flex items-center justify-between pt-2.5 border-t border-[var(--brand-maroon)]/10">
                      <span className="text-xs sm:text-sm font-semibold text-[var(--brand-maroon)]/70 truncate">
                        {product.metal}
                      </span>
                      <span className="text-xs text-[var(--brand-gold-1)] font-semibold flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                        Details &rarr;
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="mb-8 sm:mb-10 text-center flex flex-col items-center justify-center px-4">
        <p className="text-lg sm:text-2xl font-semibold text-[var(--brand-maroon)] font-serif">
          ✨ Our Exclusive Gold Collection is Coming Soon
        </p>
        <p className="mt-2 text-xs sm:text-sm text-gray-500">
          Crafted with timeless elegance. Stay tuned for our latest designs.
        </p>
      </div>

      {/* ========================================================= */}
      {/* Product Details Popup Modal — Centered & Larger */}
      {/* ========================================================= */}
      {viewproduct && selectedProduct && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8 md:p-10 bg-black/80 backdrop-blur-md animate-fadeIn"
          onClick={() => setViewProduct(false)}
        >
          <div
            className="w-full max-w-5xl max-h-[90vh] bg-white rounded-3xl shadow-2xl overflow-y-auto md:overflow-hidden flex flex-col md:flex-row relative border border-[var(--brand-gold-1)]/40 my-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={() => setViewProduct(false)}
              className="absolute top-4 right-4 z-20 w-11 h-11 rounded-full bg-white/95 backdrop-blur-md flex items-center justify-center text-[var(--brand-maroon)] hover:bg-[var(--brand-maroon)] hover:text-white transition-all shadow-lg cursor-pointer border border-[var(--brand-maroon)]/10"
              aria-label="Close details popup"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Left Column: Image Gallery Showcase */}
            <div className="w-full md:w-1/2 p-6 sm:p-8 bg-[#fdfbf7] flex flex-col justify-between border-b md:border-b-0 md:border-r border-[var(--brand-maroon)]/10 shrink-0">
              <div className="relative aspect-square w-full rounded-2xl overflow-hidden shadow-lg bg-white mb-5 border border-[var(--brand-maroon)]/15 group">
                <ImageWithFallback
                  src={
                    selectedProduct.images && selectedProduct.images[activeImageIndex]
                      ? selectedProduct.images[activeImageIndex]
                      : selectedProduct.image
                  }
                  alt={selectedProduct.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                {selectedProduct.popular && (
                  <div className="absolute top-4 left-4 bg-[var(--brand-gold-1)] text-[var(--brand-maroon)] px-3.5 py-1.5 rounded-lg font-semibold text-xs tracking-wider uppercase flex items-center gap-1.5 shadow-md">
                    <Sparkles className="w-4 h-4 fill-[var(--brand-maroon)] text-[var(--brand-maroon)]" />
                    Popular Choice
                  </div>
                )}
              </div>

              {/* Thumbnails Gallery Selector */}
              {selectedProduct.images && selectedProduct.images.length > 0 && (
                <div className="flex items-center gap-3 overflow-x-auto p-1 scrollbar-hide">
                  {selectedProduct.images.map((imgUrl: string, idx: number) => (
                    <button
                      key={idx}
                      onClick={() => setActiveImageIndex(idx)}
                      className={`relative w-20 h-20 sm:w-22 sm:h-22 rounded-xl overflow-hidden border-2 transition-all cursor-pointer flex-shrink-0 bg-white ${activeImageIndex === idx
                        ? "border-[var(--brand-gold-1)] ring-4 ring-[var(--brand-gold-1)]/30 scale-105 shadow-md"
                        : "border-[var(--brand-maroon)]/10 opacity-70 hover:opacity-100 hover:border-[var(--brand-gold-1)]/60"
                        }`}
                    >
                      <ImageWithFallback
                        src={imgUrl}
                        alt={`${selectedProduct.name} view ${idx + 1}`}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Right Column: Product Details & Actions */}
            <div className="w-full md:w-1/2 p-6 sm:p-8 md:p-10 flex flex-col justify-between overflow-y-auto min-w-0">
              <div>
                {/* Category & SKU */}
                {/* <div className="flex items-center justify-between mb-3 pr-12 sm:pr-0">
                  <span className="text-xs font-semibold text-[var(--brand-maroon)] uppercase tracking-widest bg-[var(--brand-gold-1)]/20 px-3.5 py-1 rounded-full border border-[var(--brand-gold-1)]/40">
                    {selectedProduct.category}
                  </span>
                  <span className="text-xs text-[var(--brand-maroon)]/60 font-mono">
                    SKU: {selectedProduct.sku || `PJ-00${selectedProduct.id}`}
                  </span>
                </div> */}

                {/* Product Name */}
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[var(--brand-maroon)] mb-4 font-serif leading-tight">
                  {selectedProduct.name}
                </h2>

                {/* Key Specifications Grid */}
                <div className="grid grid-cols-2 gap-4 mb-6 bg-[var(--brand-ivory)]/50 p-4 sm:p-5 rounded-2xl border border-[var(--brand-maroon)]/10 text-xs sm:text-sm">
                  <div>
                    <span className="text-[11px] text-[var(--brand-maroon)]/60 block font-medium mb-0.5">Metal & Purity</span>
                    <span className="font-semibold text-[var(--brand-maroon)]">{selectedProduct.metal}</span>
                  </div>
                  <div>
                    <span className="text-[11px] text-[var(--brand-maroon)]/60 block font-medium mb-0.5">Gross Weight</span>
                    <span className="font-semibold text-[var(--brand-maroon)]">{selectedProduct.weight || "Customizable"}</span>
                  </div>
                  <div>
                    <span className="text-[11px] text-[var(--brand-maroon)]/60 block font-medium mb-0.5">Design Style</span>
                    <span className="font-semibold text-[var(--brand-maroon)]">
                      {selectedProduct.style || "Traditional"}
                    </span>
                  </div>
                  <div>
                    <span className="text-[11px] text-[var(--brand-maroon)]/60 block font-medium mb-0.5">Metal Color</span>
                    <span className="font-semibold text-[var(--brand-maroon)]">
                      {selectedProduct.metalColor || "Yellow Gold"}
                    </span>
                  </div>
                  {/* {selectedProduct.makingCharges && (
                    <div>
                      <span className="text-[11px] text-[var(--brand-maroon)]/60 block font-medium mb-0.5">Making Charges</span>
                      <span className="font-semibold text-[var(--brand-maroon)]">{selectedProduct.makingCharges}</span>
                    </div>
                  )} */}
                  {selectedProduct.purity && (
                    <div className={selectedProduct.makingCharges ? "" : "col-span-2"}>
                      <span className="text-[11px] text-[var(--brand-maroon)]/60 block font-medium mb-0.5">Certification</span>
                      <span className="font-semibold text-emerald-700 flex items-center gap-1">
                        <ShieldCheck className="w-4 h-4 text-emerald-600 inline shrink-0" />
                        <span className="truncate">{selectedProduct.purity}</span>
                      </span>
                    </div>
                  )}
                </div>

                {/* Product Description */}
                {selectedProduct.description && (
                  <div className="mb-6">
                    <h4 className="text-xs font-bold text-[var(--brand-maroon)] uppercase tracking-wider mb-2">
                      Product Overview
                    </h4>
                    <p className="text-xs sm:text-sm text-[var(--brand-maroon)]/75 leading-relaxed">
                      {selectedProduct.description}
                    </p>
                  </div>
                )}

                {/* Trust Highlights */}
                <div className="grid grid-cols-3 gap-2 py-4 border-y border-[var(--brand-maroon)]/10 mb-6 text-center text-[10px] sm:text-xs text-[var(--brand-maroon)]">
                  <div className="flex flex-col items-center gap-1.5">
                    <ShieldCheck className="w-5 h-5 text-[var(--brand-gold-1)]" />
                    <span className="font-medium">100% BIS Hallmarked</span>
                  </div>
                  <div className="flex flex-col items-center gap-1.5">
                    <Truck className="w-5 h-5 text-[var(--brand-gold-1)]" />
                    <span className="font-medium">Insured Express Delivery</span>
                  </div>
                  <div className="flex flex-col items-center gap-1.5">
                    <Award className="w-5 h-5 text-[var(--brand-gold-1)]" />
                    <span className="font-medium">Lifetime Buyback</span>
                  </div>
                </div>
              </div>

              {/* Action Buttons & Customer Enquiry */}
              {showEnquiry ? (
                <div className="border border-[var(--brand-gold-1)]/40 rounded-2xl p-5 bg-[var(--brand-ivory)]/40">
                  {enquirySuccess ? (
                    <div className="flex flex-col items-center justify-center gap-2 py-4 text-center">
                      <div className="w-14 h-14 rounded-full bg-emerald-100 flex items-center justify-center">
                        <Check className="w-7 h-7 text-emerald-600" />
                      </div>
                      <p className="font-semibold text-[var(--brand-maroon)] text-lg">Enquiry Submitted!</p>
                      <p className="text-xs sm:text-sm text-[var(--brand-maroon)]/70">
                        Our jewelry experts will contact you shortly regarding{" "}
                        <span className="font-semibold text-[var(--brand-maroon)]">{selectedProduct.name}</span>.
                      </p>
                    </div>
                  ) : (
                    <>
                      <div className="flex items-center justify-between mb-3">
                        <h4 className="font-bold text-[var(--brand-maroon)] text-xs uppercase tracking-wider">
                          Send Product Enquiry
                        </h4>
                        <button
                          onClick={() => {
                            setShowEnquiry(false);
                            setEnquiryError("");
                          }}
                          className="text-[var(--brand-maroon)]/50 hover:text-[var(--brand-maroon)] transition-colors cursor-pointer"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="space-y-3">
                        <div>
                          <label className="text-xs font-semibold text-[var(--brand-maroon)]/70 block mb-1">
                            Full Name *
                          </label>
                          <input
                            type="text"
                            value={enquiryName}
                            onChange={(e) => setEnquiryName(e.target.value)}
                            placeholder="e.g. Ramesh Kumar"
                            className="w-full px-4 py-2.5 rounded-xl border border-[var(--brand-maroon)]/20 bg-white text-xs sm:text-sm text-[var(--brand-maroon)] placeholder-[var(--brand-maroon)]/40 focus:outline-none focus:ring-2 focus:ring-[var(--brand-gold-1)] transition-all"
                          />
                        </div>

                        <div>
                          <label className="text-xs font-semibold text-[var(--brand-maroon)]/70 block mb-1">
                            Phone Number *
                          </label>
                          <div className="relative">
                            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs sm:text-sm text-[var(--brand-maroon)]/60 font-medium">
                              +91
                            </span>
                            <input
                              type="tel"
                              value={enquiryPhone}
                              onChange={(e) =>
                                setEnquiryPhone(e.target.value.replace(/\D/g, "").slice(0, 10))
                              }
                              placeholder="9876543210"
                              className="w-full pl-11 pr-4 py-2.5 rounded-xl border border-[var(--brand-maroon)]/20 bg-white text-xs sm:text-sm text-[var(--brand-maroon)] placeholder-[var(--brand-maroon)]/40 focus:outline-none focus:ring-2 focus:ring-[var(--brand-gold-1)] transition-all"
                            />
                          </div>
                        </div>

                        {enquiryError && <p className="text-xs text-red-500 font-medium">{enquiryError}</p>}

                        <p className="text-[11px] text-[var(--brand-maroon)]/50">
                          Enquiry for:{" "}
                          <span className="font-semibold text-[var(--brand-maroon)]">{selectedProduct.name}</span> (
                          {selectedProduct.sku || `PJ-00${selectedProduct.id}`})
                        </p>

                        <button
                          onClick={handleSubmitEnquiry}
                          disabled={enquirySubmitting}
                          className="w-full py-3 rounded-xl bg-[var(--brand-maroon)] text-white font-semibold text-xs sm:text-sm flex items-center justify-center gap-2 hover:bg-[var(--brand-maroon)]/90 transition-all disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer shadow-md"
                        >
                          {enquirySubmitting ? (
                            <span className="animate-pulse">Submitting...</span>
                          ) : (
                            <>
                              <Phone className="w-4 h-4 text-[var(--brand-gold-1)]" /> Submit Enquiry
                            </>
                          )}
                        </button>
                      </div>
                    </>
                  )}
                </div>
              ) : (
                <div className="flex flex-col gap-3">
                  <div className="flex items-center gap-3">
                    {/* Wishlist Button */}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        requireAuth(
                          () => handleToggleWishlist(selectedProduct.id),
                          "Sign in to add this item to your wishlist"
                        );
                      }}
                      className={`flex-1 flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl border font-semibold text-xs sm:text-sm transition-all cursor-pointer ${wishlist.has(selectedProduct.id)
                        ? "bg-red-50 border-red-200 text-red-600 hover:bg-red-100"
                        : "border-[var(--brand-maroon)]/20 text-[var(--brand-maroon)] hover:bg-[var(--brand-maroon)]/5"
                        }`}
                    >
                      <Heart
                        className={`w-4 h-4 ${wishlist.has(selectedProduct.id) ? "fill-red-500 text-red-500" : ""
                          }`}
                      />
                      {wishlist.has(selectedProduct.id) ? "In Wishlist" : "Wishlist"}
                    </button>

                    {/* Enquiry Button */}
                    <button
                      onClick={() => {
                        requireAuth(
                          () => {
                            setShowEnquiry(true);
                            setEnquiryError("");
                          },
                          "Sign in to send an enquiry for this product"
                        );
                      }}
                      className="flex-1 flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl bg-[var(--brand-maroon)] text-white font-semibold text-xs sm:text-sm hover:bg-[var(--brand-maroon)]/90 transition-all shadow-md cursor-pointer"
                    >
                      <Phone className="w-4 h-4 text-[var(--brand-gold-1)]" />
                      Inquire Now
                    </button>
                  </div>

                  {/* WhatsApp Direct Chat Button */}
                  <a
                    href={`https://wa.me/${shopWhatsappNumber}?text=${encodeURIComponent(
                      `Hi Purnima Jeweller, I am interested in: ${selectedProduct.name} (SKU: ${selectedProduct.sku || "PJ-00" + selectedProduct.id})`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-emerald-600 text-white font-semibold text-xs sm:text-sm hover:bg-emerald-700 transition-all shadow-md cursor-pointer"
                  >
                    <MessageCircle className="w-4 h-4 fill-white text-emerald-600" />
                    Chat on WhatsApp
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}