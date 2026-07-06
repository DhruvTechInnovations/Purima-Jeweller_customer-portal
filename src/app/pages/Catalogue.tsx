import { useState } from "react";
import { Heart, Filter, SlidersHorizontal } from "lucide-react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

export default function Catalogue() {
  const [showFilters, setShowFilters] = useState(false);
  const [selectedCategory, setSelectedCategory] =
    useState("all");
  const [priceRange, setPriceRange] = useState([0, 500000]);
  const [sortBy, setSortBy] = useState("popularity");

  const categories = [
    "All",
    "Rings",
    "Necklaces",
    "Earrings",
    "Bangles",
    "Bridal",
  ];
  const metalTypes = [
    "Gold 22K",
    "Gold 24K",
    "Diamond",
    "Platinum",
  ];

  const products = [
    {
      id: 1,
      name: "Elegant Diamond Ring",
      price: "~ 45000",
      weight: "3.5g",
      metal: "Gold 22K",
      image:
        "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=600&h=600&fit=crop",
      category: "Rings",
      wishlisted: false,
    },
    {
      id: 2,
      name: "Traditional Gold Necklace",
      price: "~125000",
      weight: "15.2g",
      metal: "Gold 22K",
      image:
        "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=600&h=600&fit=crop",
      category: "Necklaces",
      wishlisted: true,
    },
    {
      id: 3,
      name: "Pearl Drop Earrings",
      price: "~28000",
      weight: "4.8g",
      metal: "Gold 22K",
      image:
        "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=600&h=600&fit=crop",
      category: "Earrings",
      wishlisted: false,
    },
    {
      id: 4,
      name: "Kundan Bridal Set",
      price: "~285000",
      weight: "45.5g",
      metal: "Gold 22K",
      image:
        "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=600&h=600&fit=crop",
      category: "Bridal",
      wishlisted: false,
    },
    {
      id: 5,
      name: "Designer Gold Bangles",
      price: "~95000",
      weight: "25.3g",
      metal: "Gold 22K",
      image:
        "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=600&h=600&fit=crop",
      category: "Bangles",
      wishlisted: true,
    },
    {
      id: 6,
      name: "Solitaire Diamond Ring",
      price: "~78000",
      weight: "2.8g",
      metal: "Platinum",
      image:
        "https://images.unsplash.com/photo-1603561596112-0a132b757442?w=600&h=600&fit=crop",
      category: "Rings",
      wishlisted: false,
    },
  ];

  return (
    <div className="min-h-screen bg-[var(--brand-ivory)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="mb-8">
          <h1 className="font-bold text-4xl lg:text-5xl text-[var(--brand-maroon)] mb-3">
            Our Collections
          </h1>
          <p className="text-lg text-[var(--brand-maroon)]/70">
            Explore our exquisite range of handcrafted jewellery
          </p>
        </div>

        {/* Filter Bar */}
        <div className="bg-white rounded-2xl p-4 shadow-md mb-8 flex flex-wrap items-center justify-between gap-4">
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center space-x-2 px-4 py-2 bg-[var(--brand-maroon)] text-white rounded-xl hover:bg-[var(--brand-maroon)]/90 transition-colors"
          >
            <SlidersHorizontal className="w-5 h-5" />
            <span className="font-semibold">Filters</span>
          </button>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="px-4 py-2 bg-white border border-[var(--brand-maroon)]/20 rounded-xl text-[var(--brand-maroon)] font-medium focus:outline-none focus:ring-2 focus:ring-[var(--brand-gold-1)]"
          >
            <option value="popularity">Most Popular</option>
            <option value="price-low">
              Price: Low to High
            </option>
            <option value="price-high">
              Price: High to Low
            </option>
            <option value="newest">Newest First</option>
          </select>
          <div className="text-[var(--brand-maroon)]/70">
            Showing{" "}
            <span className="font-semibold text-[var(--brand-maroon)]">
              {products.length}
            </span>{" "}
            products
          </div>
        </div>

        <div className="grid lg:grid-cols-4 gap-8">
          {/* Sidebar Filters */}
          <div
            className={`lg:col-span-1 ${showFilters ? "block" : "hidden lg:block"}`}
          >
            <div className="bg-white rounded-2xl p-6 shadow-lg sticky top-24">
              {/* Categories */}
              <div className="mb-8">
                <h3 className="font-semibold text-xl text-[var(--brand-maroon)] mb-4">
                  Category
                </h3>
                <div className="space-y-2">
                  {categories.map((category) => (
                    <label
                      key={category}
                      className="flex items-center space-x-3 cursor-pointer group"
                    >
                      <input
                        type="radio"
                        name="category"
                        checked={
                          selectedCategory ===
                          category.toLowerCase()
                        }
                        onChange={() =>
                          setSelectedCategory(
                            category.toLowerCase(),
                          )
                        }
                        className="w-4 h-4 text-[var(--brand-maroon)] focus:ring-[var(--brand-gold-1)]"
                      />
                      <span className="text-[var(--brand-maroon)]/70 group-hover:text-[var(--brand-maroon)] transition-colors">
                        {category}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Price Range */}
              <div className="mb-8">
                <h3 className="font-semibold text-xl text-[var(--brand-maroon)] mb-4">
                  Price Range
                </h3>
                <div className="space-y-4">
                  <input
                    type="range"
                    min="0"
                    max="500000"
                    step="5000"
                    value={priceRange[1]}
                    onChange={(e) =>
                      setPriceRange([
                        priceRange[0],
                        parseInt(e.target.value),
                      ])
                    }
                    className="w-full accent-[var(--brand-gold-1)]"
                  />
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-[var(--brand-maroon)]/70">
                      ₹0
                    </span>
                    <span className="font-semibold text-[var(--brand-maroon)]">
                      ₹{priceRange[1].toLocaleString()}
                    </span>
                  </div>
                </div>
              </div>

              {/* Metal Type */}
              <div className="mb-8">
                <h3 className="font-semibold text-xl text-[var(--brand-maroon)] mb-4">
                  Metal Type
                </h3>
                <div className="space-y-2">
                  {metalTypes.map((metal) => (
                    <label
                      key={metal}
                      className="flex items-center space-x-3 cursor-pointer group"
                    >
                      <input
                        type="checkbox"
                        className="w-4 h-4 text-[var(--brand-maroon)] rounded focus:ring-[var(--brand-gold-1)]"
                      />
                      <span className="text-[var(--brand-maroon)]/70 group-hover:text-[var(--brand-maroon)] transition-colors">
                        {metal}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Weight Range */}
              <div>
                <h3 className="font-semibold text-xl text-[var(--brand-maroon)] mb-4">
                  Weight
                </h3>
                <select className="w-full px-4 py-2 bg-[var(--brand-ivory)]/50 border border-[var(--brand-maroon)]/20 rounded-xl text-[var(--brand-maroon)] focus:outline-none focus:ring-2 focus:ring-[var(--brand-gold-1)]">
                  <option>All Weights</option>
                  <option>0-5g</option>
                  <option>5-10g</option>
                  <option>10-20g</option>
                  <option>20g+</option>
                </select>
              </div>
            </div>
          </div>

          {/* Product Grid */}
          <div className="lg:col-span-3">
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {products.map((product) => (
                <div
                  key={product.id}
                  className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 group"
                >
                  <div className="relative aspect-square overflow-hidden">
                    <ImageWithFallback
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <button className="absolute top-4 right-4 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white transition-all group/heart">
                      <Heart
                        className={`w-5 h-5 transition-all ${
                          product.wishlisted
                            ? "fill-red-500 text-red-500"
                            : "text-[var(--brand-maroon)] group-hover/heart:fill-red-500 group-hover/heart:text-red-500"
                        }`}
                      />
                    </button>
                    <div className="absolute bottom-4 left-4 bg-[var(--brand-gold-1)] text-[var(--brand-maroon)] px-3 py-1.5 rounded-lg font-semibold text-sm">
                      {product.category}
                    </div>
                  </div>
                  <div className="p-5">
                    <h3 className="font-semibold text-xl text-[var(--brand-maroon)] mb-2">
                      {product.name}
                    </h3>
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-sm text-[var(--brand-maroon)]/60">
                        {product.metal}
                      </span>
                      <span className="text-sm text-[var(--brand-maroon)]/60">
                        {product.weight}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-2xl font-bold text-[var(--brand-maroon)]">
                        ₹{product.price.toLocaleString()}
                      </span>
                      <button className="px-4 py-2 bg-[var(--brand-maroon)] text-white rounded-lg font-semibold hover:bg-[var(--brand-maroon)]/90 transition-colors text-sm">
                        View Details
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}