
// "use client";

// import { useState, useMemo, useEffect } from "react";
// import { Heart, Filter, SlidersHorizontal, Search, Sparkles, X, ShieldCheck, Award, Truck, Check, Phone } from "lucide-react";
// import { ImageWithFallback } from "./figma/ImageWithFallback";
// import { m } from "framer-motion";
// import { useAuth } from "@/providers/AuthProvider";
// import { wishlistService } from "@/services/wishlistService";

// export default function Catalogue() {
//   const { requireAuth } = useAuth();
//   const [showFilters, setShowFilters] = useState(false);
//   const [selectedCategory, setSelectedCategory] = useState("all");
//   const [searchQuery, setSearchQuery] = useState("");
//   const [debouncedSearchQuery, setDebouncedSearchQuery] = useState("");
//   const [selectedMetals, setSelectedMetals] = useState<string>("All");
//   const [selectedWeight, setSelectedWeight] = useState("All Weights");
//   const [selectedPrice, setSelectedPrice] = useState("All Prices");
//   const [selectedStyle, setSelectedStyle] = useState("All");
//   const [selectedMetalColor, setSelectedMetalColor] = useState("All");
//   const [selectedAgeGroup, setSelectedAgeGroup] = useState("All");
//   const [selectedGender, setSelectedGender] = useState("All");
//   // Wishlist state (set of product IDs)
//   const [wishlist, setWishlist] = useState<Set<number>>(new Set());

//   const [viewproduct, setViewProduct] = useState(false);
//   const [selectedProduct, setSelectedProduct] = useState<any>(null);
//   const [activeImageIndex, setActiveImageIndex] = useState<number>(0);

//   // Enquiry form state
//   const [showEnquiry, setShowEnquiry] = useState(false);
//   const [enquiryName, setEnquiryName] = useState("");
//   const [enquiryPhone, setEnquiryPhone] = useState("");
//   const [enquirySubmitting, setEnquirySubmitting] = useState(false);
//   const [enquirySuccess, setEnquirySuccess] = useState(false);
//   const [enquiryError, setEnquiryError] = useState("");

//   useEffect(() => {
//     const handler = setTimeout(() => {
//       setDebouncedSearchQuery(searchQuery);
//     }, 300);
//     return () => {
//       clearTimeout(handler);
//     };
//   }, [searchQuery]);

//   // Submit Enquiry API function
//   // Backend: POST http://localhost:3005/api/v1/enquiry
//   // Table: enquiries(id, customer_name, phone_number, product_id, product_name, product_sku, created_at)
//   const handleSubmitEnquiry = async () => {
//     if (!enquiryName.trim()) {
//       setEnquiryError("Please enter your name.");
//       return;
//     }
//     if (!/^[6-9]\d{9}$/.test(enquiryPhone.trim())) {
//       setEnquiryError("Please enter a valid 10-digit Indian mobile number.");
//       return;
//     }
//     setEnquiryError("");
//     setEnquirySubmitting(true);
//     try {
//       const res = await fetch("http://localhost:3005/api/v1/enquiry", {
//         method: "POST",
//         credentials: "include",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({
//           customer_name: enquiryName.trim(),
//           phone_number: enquiryPhone.trim(),
//           product_id: selectedProduct?.id,
//           product_name: selectedProduct?.name,
//           product_sku: selectedProduct?.sku,
//         }),
//       });
//       if (!res.ok) throw new Error("Failed to submit enquiry");
//       setEnquirySuccess(true);
//       setEnquiryName("");
//       setEnquiryPhone("");
//       setTimeout(() => {
//         setEnquirySuccess(false);
//         setShowEnquiry(false);
//       }, 3000);
//     } catch (err) {
//       setEnquiryError("Something went wrong. Please try again.");
//     } finally {
//       setEnquirySubmitting(false);
//     }
//   };


//   useEffect(() => {
//     const fetchWishlist = async () => {
//       try {
//         const res = await wishlistService.getWishlist();
//         if (res.ok) {
//           const data = await res.json();
//           const id = data.data.map((item: any) => item.id);
//           setWishlist(new Set(id || []));
//         }
//       } catch (err) {
//         console.error('Failed to fetch wishlist', err);
//       }
//     };
//     fetchWishlist();
//   }, []);

//   const handleToggleWishlist = async (productId: number) => {
//     // Find the complete product object
//     const product = products.find((p) => p.id === productId);

//     if (!product) {
//       console.error("Product not found");
//       return;
//     }

//     // Optimistic update
//     setWishlist(prev => {
//       const newSet = new Set(prev);

//       if (newSet.has(productId)) {
//         newSet.delete(productId);
//       } else {
//         newSet.add(productId);
//       }

//       return newSet;
//     });

//     try {
//       const data = await wishlistService.toggleWishlist(
//         productId,
//         product
//       );

//       if (!data.success) {
//         setWishlist(prev => {
//           const newSet = new Set(prev);

//           if (newSet.has(productId)) {
//             newSet.delete(productId);
//           } else {
//             newSet.add(productId);
//           }

//           return newSet;
//         });
//       }
//     } catch (err) {
//       console.error("Failed to toggle wishlist", err);

//       // Revert optimistic update
//       setWishlist(prev => {
//         const newSet = new Set(prev);

//         if (newSet.has(productId)) {
//           newSet.delete(productId);
//         } else {
//           newSet.add(productId);
//         }

//         return newSet;
//       });
//     }
//   };

//   const categories = [
//     "All",
//     "Rings",
//     "Necklaces",
//     "Earrings",
//     "Bangles"
//   ];
//   const metalTypes = [
//     "All",
//     "Gold 22K",
//     "Gold 24K",
//     "Gold 18K",
//     "Silver",
//     "Diamond",
//   ];

//   const ageGroups = ["All", "Kids", "Teen", "Adult", "Senior"];
//   const genders = ["All", "Men", "Women", "Uni"];


//   //   {
//   //     id: 0,
//   //     name: "Elegant Diamond Ring",
//   //     price: "~ 45,000",
//   //     weight: "",
//   //     metal: "Diamond",
//   //     style: "Minimalist",
//   //     metalColor: "Yellow Gold",
//   //     ageGroup: "Adult",
//   //     gender: "Women",
//   //     image:
//   //       "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=600&h=600&fit=crop",
//   //     // images: [
//   //     //   "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=800&h=800&fit=crop",
//   //     //   "https://images.unsplash.com/photo-1603561596112-0a132b757442?w=800&h=800&fit=crop",
//   //     //   "https://images.unsplash.com/photo-1598560917505-59a3ad559071?w=800&h=800&fit=crop"
//   //     // ],
//   //     category: "Rings",
//   //     popular: true,
//   //     wishlisted: false,
//   //     sku: "PJ-RNG-101",
//   //     purity: "22K (916) BIS Hallmarked",
//   //     makingCharges: "12%",
//   //     description: "Exquisitely handcrafted 22K gold ring set with a brilliant solitaire diamond. Designed for timeless elegance and comfortable daily wear.",
//   //   },
//   //   {
//   //     id: 1,
//   //     name: "Traditional Gold Necklace",
//   //     price: "~1,25,000",
//   //     weight: "",
//   //     metal: "Gold 22K",
//   //     style: "Traditional",
//   //     metalColor: "Yellow Gold",
//   //     ageGroup: "Adult",
//   //     gender: "Women",
//   //     image: '/images/necklace_home.jpeg',
//   //     // images: [
//   //     //   "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=800&h=800&fit=crop",
//   //     //   "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=800&h=800&fit=crop",
//   //     //   "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=800&h=800&fit=crop"
//   //     // ],
//   //     category: "Necklaces",
//   //     popular: true,
//   //     wishlisted: true,
//   //     sku: "PJ-NCK-204",
//   //     purity: "22K 916 BIS Hallmarked",
//   //     makingCharges: "14%",
//   //     description: "A heritage temple design gold necklace featuring detailed peacock carving and ruby stone accents, handcrafted by master artisans.",
//   //   },
//   //   {
//   //     id: 2,
//   //     name: "Pearl Drop Earrings",
//   //     price: "~28,000",
//   //     weight: "",
//   //     metal: "Gold 22K",
//   //     style: "Casual",
//   //     metalColor: "Yellow Gold",
//   //     ageGroup: "Teen",
//   //     gender: "Women",
//   //     image:
//   //       "/images/earrings_2.png",
//   //     // images: [
//   //     //   "/images/earrings_2.png",
//   //     //   "https://images.unsplash.com/photo-1630019852942-f89202989a59?w=800&h=800&fit=crop",
//   //     //   "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=800&h=800&fit=crop"
//   //     // ],
//   //     category: "Earrings",
//   //     popular: false,
//   //     wishlisted: false,
//   //     sku: "PJ-ERG-302",
//   //     purity: "22K BIS Hallmarked",
//   //     makingCharges: "10%",
//   //     description: "Graceful natural freshwater pearl drop earrings set in 22K yellow gold. Lightweight and ideal for both festive and everyday sophistication.",
//   //   },
//   //   {
//   //     id: 3,
//   //     name: "Elegant Necklace",
//   //     price: "~2,85,000",
//   //     weight: "",
//   //     metal: "Gold 22K",
//   //     style: "Bridal",
//   //     metalColor: "Yellow Gold",
//   //     ageGroup: "Adult",
//   //     gender: "Women",
//   //     image:
//   //       "/images/necklace_2.jpeg",
//   //     // images: [
//   //     //   "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=800&h=800&fit=crop",
//   //     //   "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=800&h=800&fit=crop",
//   //     //   "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=800&h=800&fit=crop"
//   //     // ],
//   //     category: "Bridal",
//   //     popular: false,
//   //     wishlisted: false,
//   //     sku: "PJ-BDL-401",
//   //     purity: "22K Kundan & Uncut Diamonds",
//   //     makingCharges: "16%",
//   //     description: "Grand bridal necklace set encrusted with royal Kundan stones, emerald beads, and intricate 22K pure gold filigree work.",
//   //   },
//   //   {
//   //     id: 4,
//   //     name: "Designer Gold Bangles",
//   //     price: "~95,000",
//   //     weight: "",
//   //     metal: "Gold 22K",
//   //     style: "Modern",
//   //     metalColor: "Yellow Gold",
//   //     ageGroup: "Adult",
//   //     gender: "Women",
//   //     image: '/images/bangles_home.jpeg',
//   //     // images: [
//   //     //   "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=800&h=800&fit=crop",
//   //     //   "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=800&h=800&fit=crop",
//   //     //   "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=800&h=800&fit=crop"
//   //     // ],
//   //     category: "Bangles",
//   //     popular: false,
//   //     wishlisted: true,
//   //     sku: "PJ-BNG-505",
//   //     purity: "22K 916 BIS Hallmarked",
//   //     makingCharges: "11%",
//   //     description: "Set of 2 designer gold bangles featuring precision geometric laser etching and a secure hinged lock.",
//   //   },
//   //   {
//   //     id: 5,
//   //     name: "Earring",
//   //     price: "~78,000",
//   //     weight: "",
//   //     metal: "Platinum",
//   //     style: "Minimalist",
//   //     metalColor: "Platinum",
//   //     ageGroup: "Adult",
//   //     gender: "Unisex",
//   //     image:
//   //       "/images/earring_3.jpeg",
//   //     // images: [
//   //     //   "https://images.unsplash.com/photo-1603561596112-0a132b757442?w=800&h=800&fit=crop",
//   //     //   "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=800&h=800&fit=crop",
//   //     //   "https://images.unsplash.com/photo-1598560917505-59a3ad559071?w=800&h=800&fit=crop"
//   //     // ],
//   //     category: "Rings",
//   //     popular: false,
//   //     wishlisted: false,
//   //     sku: "PJ-PLT-601",
//   //     purity: "Pt 950 Platinum & VVS Diamond",
//   //     makingCharges: "15%",
//   //     description: "Pure Pt 950 platinum band featuring a certified VVS solitaire diamond, offering understated luxury and durability.",
//   //   },
//   //   {
//   //     id: 6,
//   //     name: "Earring",
//   //     price: "~78,000",
//   //     weight: "",
//   //     metal: "Platinum",
//   //     style: "Minimalist",
//   //     metalColor: "Platinum",
//   //     ageGroup: "Adult",
//   //     gender: "Unisex",
//   //     image:
//   //       "/images/earring_4.jpeg",
//   //     // images: [
//   //     //   "https://images.unsplash.com/photo-1603561596112-0a132b757442?w=800&h=800&fit=crop",
//   //     //   "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=800&h=800&fit=crop",
//   //     //   "https://images.unsplash.com/photo-1598560917505-59a3ad559071?w=800&h=800&fit=crop"
//   //     // ],
//   //     category: "Rings",
//   //     popular: false,
//   //     wishlisted: false,
//   //     sku: "PJ-PLT-601",
//   //     purity: "Pt 950 Platinum & VVS Diamond",
//   //     makingCharges: "15%",
//   //     description: "Pure Pt 950 platinum band featuring a certified VVS solitaire diamond, offering understated luxury and durability.",
//   //   },
//   //   {
//   //     id: 7,
//   //     name: "Necklace",
//   //     price: "~78,000",
//   //     weight: "",
//   //     metal: "Platinum",
//   //     style: "Minimalist",
//   //     metalColor: "Platinum",
//   //     ageGroup: "Adult",
//   //     gender: "Unisex",
//   //     image:
//   //       "/images/necklace_4.jpeg",
//   //     // images: [
//   //     //   "https://images.unsplash.com/photo-1603561596112-0a132b757442?w=800&h=800&fit=crop",
//   //     //   "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=800&h=800&fit=crop",
//   //     //   "https://images.unsplash.com/photo-1598560917505-59a3ad559071?w=800&h=800&fit=crop"
//   //     // ],
//   //     category: "Rings",
//   //     popular: false,
//   //     wishlisted: false,
//   //     sku: "PJ-PLT-601",
//   //     purity: "Pt 950 Platinum & VVS Diamond",
//   //     makingCharges: "15%",
//   //     description: "Pure Pt 950 platinum band featuring a certified VVS solitaire diamond, offering understated luxury and durability.",
//   //   },
//   //   {
//   //     id: 8,
//   //     name: "Necklace",
//   //     price: "~78,000",
//   //     weight: "",
//   //     metal: "Platinum",
//   //     style: "Minimalist",
//   //     metalColor: "Platinum",
//   //     ageGroup: "Adult",
//   //     gender: "Unisex",
//   //     image:
//   //       "/images/necklace_5.jpeg",
//   //     // images: [
//   //     //   "https://images.unsplash.com/photo-1603561596112-0a132b757442?w=800&h=800&fit=crop",
//   //     //   "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=800&h=800&fit=crop",
//   //     //   "https://images.unsplash.com/photo-1598560917505-59a3ad559071?w=800&h=800&fit=crop"
//   //     // ],
//   //     category: "Rings",
//   //     popular: false,
//   //     wishlisted: false,
//   //     sku: "PJ-PLT-601",
//   //     purity: "Pt 950 Platinum & VVS Diamond",
//   //     makingCharges: "15%",
//   //     description: "Pure Pt 950 platinum band featuring a certified VVS solitaire diamond, offering understated luxury and durability.",
//   //   },
//   //   {
//   //     id: 9,
//   //     name: "Necklace",
//   //     price: "~78,000",
//   //     weight: "",
//   //     metal: "Platinum",
//   //     style: "Minimalist",
//   //     metalColor: "Platinum",
//   //     ageGroup: "Adult",
//   //     gender: "Unisex",
//   //     image:
//   //       "/images/necklace_6.jpeg",
//   //     // images: [
//   //     //   "https://images.unsplash.com/photo-1603561596112-0a132b757442?w=800&h=800&fit=crop",
//   //     //   "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=800&h=800&fit=crop",
//   //     //   "https://images.unsplash.com/photo-1598560917505-59a3ad559071?w=800&h=800&fit=crop"
//   //     // ],
//   //     category: "Rings",
//   //     popular: false,
//   //     wishlisted: false,
//   //     sku: "PJ-PLT-601",
//   //     purity: "Pt 950 Platinum & VVS Diamond",
//   //     makingCharges: "15%",
//   //     description: "Pure Pt 950 platinum band featuring a certified VVS solitaire diamond, offering understated luxury and durability.",
//   //   },
//   //   {
//   //     id: 10,
//   //     name: "Necklace",
//   //     price: "~78,000",
//   //     weight: "",
//   //     metal: "Platinum",
//   //     style: "Minimalist",
//   //     metalColor: "Platinum",
//   //     ageGroup: "Adult",
//   //     gender: "Unisex",
//   //     image:
//   //       "/images/necklace_7.jpeg",
//   //     // images: [
//   //     //   "https://images.unsplash.com/photo-1603561596112-0a132b757442?w=800&h=800&fit=crop",
//   //     //   "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=800&h=800&fit=crop",
//   //     //   "https://images.unsplash.com/photo-1598560917505-59a3ad559071?w=800&h=800&fit=crop"
//   //     // ],
//   //     category: "Rings",
//   //     popular: false,
//   //     wishlisted: false,
//   //     sku: "PJ-PLT-601",
//   //     purity: "Pt 950 Platinum & VVS Diamond",
//   //     makingCharges: "15%",
//   //     description: "Pure Pt 950 platinum band featuring a certified VVS solitaire diamond, offering understated luxury and durability.",
//   //   },
//   //   {
//   //     id: 11,
//   //     name: "Earring",
//   //     price: "~78,000",
//   //     weight: "",
//   //     metal: "Platinum",
//   //     style: "Minimalist",
//   //     metalColor: "Platinum",
//   //     ageGroup: "Adult",
//   //     gender: "Unisex",
//   //     image:
//   //       "/images/earring_3.jpeg",
//   //     // images: [
//   //     //   "https://images.unsplash.com/photo-1603561596112-0a132b757442?w=800&h=800&fit=crop",
//   //     //   "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=800&h=800&fit=crop",
//   //     //   "https://images.unsplash.com/photo-1598560917505-59a3ad559071?w=800&h=800&fit=crop"
//   //     // ],
//   //     category: "Rings",
//   //     popular: false,
//   //     wishlisted: false,
//   //     sku: "PJ-PLT-601",
//   //     purity: "Pt 950 Platinum & VVS Diamond",
//   //     makingCharges: "15%",
//   //     description: "Pure Pt 950 platinum band featuring a certified VVS solitaire diamond, offering understated luxury and durability.",
//   //   },

//   // ];
//   const products = [
//     // =========================
//     // Necklaces
//     // =========================
//     {
//       id: 1,
//       name: "Traditional Gold Necklace",
//       price: "~1,25,000",
//       weight: "",
//       metal: "Gold 22K",
//       style: "Traditional",
//       metalColor: "Yellow Gold",
//       ageGroup: "Adult",
//       gender: "Women",
//       image: "/images/necklace_home.jpeg",
//       category: "Necklaces",
//       popular: true,
//       wishlisted: true,
//       sku: "PJ-NCK-204",
//       purity: "22K 916 BIS Hallmarked",
//       makingCharges: "14%",
//       description:
//         "A heritage temple design gold necklace featuring detailed peacock carving and ruby stone accents, handcrafted by master artisans.",
//     },
//     {
//       id: 7,
//       name: "Necklace",
//       price: "~78,000",
//       weight: "",
//       metal: "Gold 22k",
//       style: "Minimalist",
//       metalColor: "Gold",
//       ageGroup: "Adult",
//       gender: "Unisex",
//       image: "/images/necklace_4.jpeg",
//       category: "Necklaces",
//       popular: false,
//       wishlisted: false,
//       sku: "PJ-PLT-601",
//       purity: "Pt 950 Platinum & VVS Diamond",
//       makingCharges: "15%",
//       description:
//         "Pure Pt 950 platinum band featuring a certified VVS solitaire diamond, offering understated luxury and durability.",
//     },
//     {
//       id: 8,
//       name: "Necklace",
//       price: "~78,000",
//       weight: "",
//       metal: "Gold 22k",
//       style: "Minimalist",
//       metalColor: "Gold",
//       ageGroup: "Adult",
//       gender: "Unisex",
//       image: "/images/necklace_5.jpeg",
//       category: "Necklaces",
//       popular: false,
//       wishlisted: false,
//       sku: "PJ-PLT-601",
//       purity: "Pt 950 Platinum & VVS Diamond",
//       makingCharges: "15%",
//       description:
//         "Pure Pt 950 platinum band featuring a certified VVS solitaire diamond, offering understated luxury and durability.",
//     },
//     {
//       id: 9,
//       name: "Necklace",
//       price: "~78,000",
//       weight: "",
//       metal: "Gold 22k",
//       style: "Minimalist",
//       metalColor: "Gold",
//       ageGroup: "Adult",
//       gender: "Unisex",
//       image: "/images/necklace_6.jpeg",
//       category: "Necklaces",
//       popular: false,
//       wishlisted: false,
//       sku: "PJ-PLT-601",
//       purity: "Pt 950 Platinum & VVS Diamond",
//       makingCharges: "15%",
//       description:
//         "Pure Pt 950 platinum band featuring a certified VVS solitaire diamond, offering understated luxury and durability.",
//     },
//     {
//       id: 10,
//       name: "Necklace",
//       price: "~78,000",
//       weight: "",
//       metal: "Gold 22k",
//       style: "Minimalist",
//       metalColor: "Gold",
//       ageGroup: "Adult",
//       gender: "Unisex",
//       image: "/images/necklace_7.jpeg",
//       category: "Necklaces",
//       popular: false,
//       wishlisted: false,
//       sku: "PJ-PLT-601",
//       purity: "Pt 950 Platinum & VVS Diamond",
//       makingCharges: "15%",
//       description:
//         "Pure Pt 950 platinum band featuring a certified VVS solitaire diamond, offering understated luxury and durability.",
//     },

//     // =========================
//     // Earrings
//     // =========================
//     {
//       id: 2,
//       name: "Pearl Drop Earrings",
//       price: "~28,000",
//       weight: "",
//       metal: "Gold 22K",
//       style: "Casual",
//       metalColor: "Yellow Gold",
//       ageGroup: "Teen",
//       gender: "Women",
//       image: "/images/earrings_2.png",
//       category: "Earrings",
//       popular: false,
//       wishlisted: false,
//       sku: "PJ-ERG-302",
//       purity: "22K BIS Hallmarked",
//       makingCharges: "10%",
//       description:
//         "Graceful natural freshwater pearl drop earrings set in 22K yellow gold. Lightweight and ideal for both festive and everyday sophistication.",
//     },
//     {
//       id: 6,
//       name: "Earring",
//       price: "~78,000",
//       weight: "",
//       metal: "Gold 22k",
//       style: "Minimalist",
//       metalColor: "Gold",
//       ageGroup: "Adult",
//       gender: "Unisex",
//       image: "/images/earring_4.jpeg",
//       category: "Earrings",
//       popular: false,
//       wishlisted: false,
//       sku: "PJ-PLT-601",
//       purity: "Pt 950 Platinum & VVS Diamond",
//       makingCharges: "15%",
//       description:
//         "Pure Pt 950 platinum band featuring a certified VVS solitaire diamond, offering understated luxury and durability.",
//     },

//     {
//       id: 11,
//       name: "Earring",
//       price: "~78,000",
//       weight: "",
//       metal: "Gold 22k",
//       style: "Minimalist",
//       metalColor: "Gold",
//       ageGroup: "Adult",
//       gender: "Unisex",
//       image: "/images/earring_3.jpeg",
//       category: "Earrings",
//       popular: false,
//       wishlisted: false,
//       sku: "PJ-PLT-601",
//       purity: "Pt 950 Platinum & VVS Diamond",
//       makingCharges: "15%",
//       description:
//         "Pure Pt 950 platinum band featuring a certified VVS solitaire diamond, offering understated luxury and durability.",
//     },

//     // =========================
//     // Rings
//     // =========================
//     {
//       id: 4,
//       name: "Designer Gold Bangles",
//       price: "~95,000",
//       weight: "",
//       metal: "Gold 22K",
//       style: "Modern",
//       metalColor: "Yellow Gold",
//       ageGroup: "Adult",
//       gender: "Women",
//       image: "/images/bangles_home.jpeg",
//       category: "Bangles",
//       popular: false,
//       wishlisted: true,
//       sku: "PJ-BNG-505",
//       purity: "22K 916 BIS Hallmarked",
//       makingCharges: "11%",
//       description:
//         "Set of 2 designer gold bangles featuring precision geometric laser etching and a secure hinged lock.",
//     },
//     {
//       id: 0,
//       name: "Elegant Diamond Ring",
//       price: "~45,000",
//       weight: "",
//       metal: "Diamond",
//       style: "Minimalist",
//       metalColor: "Yellow Gold",
//       ageGroup: "Adult",
//       gender: "Women",
//       image:
//         "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=600&h=600&fit=crop",
//       category: "Rings",
//       popular: true,
//       wishlisted: false,
//       sku: "PJ-RNG-101",
//       purity: "22K (916) BIS Hallmarked",
//       makingCharges: "12%",
//       description:
//         "Exquisitely handcrafted 22K gold ring set with a brilliant solitaire diamond. Designed for timeless elegance and comfortable daily wear.",
//     },

//     // =========================
//     // Bangles
//     // =========================

//     // =========================
//     // Bridal
//     // =========================
//   ];
//   const filteredProducts = useMemo(() => {
//     return products.filter((product) => {
//       const matchesCategory =
//         selectedCategory === "all" ||
//         product.category.toLowerCase() === selectedCategory;

//       const matchesSearch = product.name
//         .toLowerCase()
//         .includes(debouncedSearchQuery.toLowerCase());

//       const matchesMetal =
//         selectedMetals === 'All' || selectedMetals.includes(product.metal);

//       let matchesWeight = true;
//       if (selectedWeight !== "All Weights") {
//         const weightVal = parseFloat(product.weight);
//         if (selectedWeight === "0-5g") matchesWeight = weightVal >= 0 && weightVal <= 5;
//         else if (selectedWeight === "5-10g") matchesWeight = weightVal > 5 && weightVal <= 10;
//         else if (selectedWeight === "10-20g") matchesWeight = weightVal > 10 && weightVal <= 20;
//         else if (selectedWeight === "20g+") matchesWeight = weightVal > 20;
//       }

//       const matchesStyle = selectedStyle === "All" || product.style === selectedStyle;
//       const matchesMetalColor = selectedMetalColor === "All" || product.metalColor === selectedMetalColor;

//       let matchesPrice = true;
//       if (selectedPrice !== "All Prices") {
//         const priceVal = parseFloat(product.price.replace(/[^0-9]/g, ''));
//         if (selectedPrice === "Under ₹50k") matchesPrice = priceVal < 50000;
//         else if (selectedPrice === "₹50k - ₹1L") matchesPrice = priceVal >= 50000 && priceVal <= 100000;
//         else if (selectedPrice === "Over ₹1L") matchesPrice = priceVal > 100000;
//       }

//       const matchesAgeGroup = selectedAgeGroup === "All" || product.ageGroup === selectedAgeGroup;
//       const matchesGender = selectedGender === "All" || product.gender === selectedGender;

//       return matchesCategory && matchesSearch && matchesMetal && matchesWeight && matchesStyle && matchesMetalColor && matchesPrice && matchesAgeGroup && matchesGender;
//     });
//   }, [selectedCategory, debouncedSearchQuery, selectedMetals, selectedWeight, selectedPrice, selectedStyle, selectedMetalColor, selectedAgeGroup, selectedGender]);

//   return (
//     <div className="min-h-screen">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
//         {/* Header */}
//         <div className="mb-8">
//           <h1 className="font-bold text-4xl lg:text-5xl text-[var(--brand-maroon)] mb-3">
//             Our Collections
//           </h1>
//           <p className="text-lg text-[var(--brand-maroon)]/70">
//             Explore our exquisite range of handcrafted jewellery
//           </p>
//         </div>

//         {/* Filter Bar */}

//         <div>
//           <div className="bg-white rounded-2xl p-4 shadow-md mb-8 flex flex-wrap items-center justify-between gap-4 z-20">
//             {/* <button
//               onClick={() => setShowFilters(!showFilters)}
//               className="flex items-center space-x-2 px-4 py-2 bg-[var(--brand-maroon)] text-white rounded-xl hover:bg-[var(--brand-maroon)]/90 transition-colors"
//             >
//               <SlidersHorizontal className="w-5 h-5" />
//               <span className="font-semibold">Filters</span>
//             </button> */}

//             <div className="flex-1 min-w-[200px] max-w-md mx-4">
//               <div className="relative">
//                 <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[var(--brand-maroon)]/40" />
//                 <input
//                   type="text"
//                   placeholder="Search products..."
//                   value={searchQuery}
//                   onChange={(e) => setSearchQuery(e.target.value)}
//                   className="w-full pl-10 pr-4 py-2 bg-[var(--brand-ivory)]/50 border border-[var(--brand-maroon)]/20 rounded-xl text-[var(--brand-maroon)] focus:outline-none focus:ring-2 focus:ring-[var(--brand-gold-1)] placeholder-[var(--brand-maroon)]/50"
//                 />
//               </div>
//             </div>

//             <div className="text-[var(--brand-maroon)]/70">
//               Showing{" "}
//               <span className="font-semibold text-[var(--brand-maroon)]">
//                 {filteredProducts.length}
//               </span>{" "}
//               products
//             </div>
//           </div>

//           <div className="grid lg:grid-cols-4 gap-8">
//             {/* Sidebar Filters */}
//             <div
//               className={`lg:col-span-1 ${showFilters ? "block" : "hidden lg:block"}`}
//             >
//               <div className="bg-white rounded-2xl p-6 shadow-lg sticky top-30">
//                 {/* Categories */}
//                 {/* <div className="mb-8">
//                 <h3 className="font-semibold text-xl text-[var(--brand-maroon)] mb-4">
//                   Category
//                 </h3>
//                 <div className="space-y-2">
//                 </div>
//                 </div> */}
//                 <div className="mb-8">
//                   <h3 className="font-semibold text-xl text-[var(--brand-maroon)] mb-4">
//                     Category
//                   </h3>
//                   <div className="space-y-2">
//                     {metalTypes.map((metal) => (
//                       <label
//                         key={metal}
//                         className="flex items-center space-x-3 cursor-pointer group"
//                       >
//                         <input
//                           type="radio"
//                           checked={selectedMetals.includes(metal)}
//                           onChange={(e) => {

//                             setSelectedMetals(metal);

//                           }}
//                           className="w-4 h-4 text-[var(--brand-maroon)] rounded focus:ring-[var(--brand-gold-1)]"
//                         />
//                         <span className="text-[var(--brand-maroon)]/70 group-hover:text-[var(--brand-maroon)] transition-colors">
//                           {metal}
//                         </span>
//                       </label>
//                     ))}
//                   </div>
//                 </div>


//                 {/* Metal Type */}

//                 {/* Age Group */}
//                 <div className="mb-8">
//                   <h3 className="font-semibold text-xl text-[var(--brand-maroon)] mb-4">
//                     Age Group
//                   </h3>
//                   <select
//                     value={selectedAgeGroup}
//                     onChange={(e) => setSelectedAgeGroup(e.target.value)}
//                     className="w-full px-4 py-2 bg-[var(--brand-ivory)]/50 border border-[var(--brand-maroon)]/20 rounded-xl text-[var(--brand-maroon)] focus:outline-none focus:ring-2 focus:ring-[var(--brand-gold-1)]"
//                   >
//                     {ageGroups.map((age) => (
//                       <option key={age} value={age}>{age}</option>
//                     ))}
//                   </select>
//                 </div>

//                 {/* Gender */}
//                 <div className="mb-8">
//                   <h3 className="font-semibold text-xl text-[var(--brand-maroon)] mb-4">
//                     Gender
//                   </h3>
//                   <select
//                     value={selectedGender}
//                     onChange={(e) => setSelectedGender(e.target.value)}
//                     className="w-full px-4 py-2 bg-[var(--brand-ivory)]/50 border border-[var(--brand-maroon)]/20 rounded-xl text-[var(--brand-maroon)] focus:outline-none focus:ring-2 focus:ring-[var(--brand-gold-1)]"
//                   >
//                     {genders.map((g) => (
//                       <option key={g} value={g}>{g}</option>
//                     ))}
//                   </select>
//                 </div>

//                 {/* Weight Range */}
//                 <div>
//                   <h3 className="font-semibold text-xl text-[var(--brand-maroon)] mb-4">
//                     Weight
//                   </h3>
//                   <select
//                     value={selectedWeight}
//                     onChange={(e) => setSelectedWeight(e.target.value)}
//                     className="w-full px-4 py-2 bg-[var(--brand-ivory)]/50 border border-[var(--brand-maroon)]/20 rounded-xl text-[var(--brand-maroon)] focus:outline-none focus:ring-2 focus:ring-[var(--brand-gold-1)]"
//                   >
//                     <option value="All Weights">All Weights</option>
//                     <option value="0-5g">0-5g</option>
//                     <option value="5-10g">5-10g</option>
//                     <option value="10-20g">10-20g</option>
//                     <option value="20g+">20g+</option>
//                   </select>
//                 </div>
//               </div>
//             </div>

//             {/* Product Grid */}
//             <div className="lg:col-span-3">



//               {/* product grid filter bar */}
//               <div className="rounded-full z-30 bg-white">
//                 <div className="px-1 py-1">

//                   {/* <h2 className="text-center text-sm tracking-[0.25em] uppercase text-[var(--brand-maroon)]/60 mb-5">
//                   Browse Collection
//                 </h2> */}

//                   <div className="flex justify-between">
//                     <div className="flex gap-1 overflow-x-auto scrollbar-hide p-2">
//                       {categories.map((category) => (
//                         <button
//                           key={category}
//                           onClick={() => setSelectedCategory(category.toLocaleLowerCase())}
//                           className={`
//                                  whitespace-nowrap
//                                  rounded-full
//                                  px-6
//                                  py-2.5
//                                  text-sm
//                                  font-medium
//                                  transition-all
//                                  duration-300
//                                   border
//                                   cursor-pointer

//                          ${selectedCategory === category
//                               ? "bg-[var(--brand-gold-1)] border-[var(--brand-gold-1)] text-[var(--brand-maroon)] shadow-md scale-105"
//                               : "bg-white border-[var(--brand-maroon)]/10 text-[var(--brand-maroon)]/70 hover:border-[var(--brand-gold-1)] hover:bg-[var(--brand-gold-2)]/20"
//                             }
//                       `}
//                         >
//                           {category}
//                         </button>
//                       ))}
//                     </div>
//                     <div className="relative">
//                       {/* <button
//                         onClick={() => setShowFilters(!showFilters)}
//                         className="flex items-center space-x-2 px-4 py-2 bg-[var(--brand-maroon)] text-white rounded-xl hover:bg-[var(--brand-maroon)]/90 transition-colors"
//                       >
//                         <SlidersHorizontal className="w-4 h-4" />
//                         <span className="font-semibold">Filters</span>
//                       </button> */}

//                       {showFilters && (
//                         <div className="absolute right-0 top-full mt-2 w-72 bg-white rounded-xl shadow-xl border border-gray-100 p-4 z-50">
//                           <div className="space-y-4">
//                             <div>
//                               <label className="text-xs font-semibold text-[var(--brand-maroon)]/70 uppercase tracking-wider mb-1 block">Price Range</label>
//                               <select
//                                 value={selectedPrice}
//                                 onChange={(e) => setSelectedPrice(e.target.value)}
//                                 className="w-full px-3 py-2 bg-[var(--brand-ivory)]/50 border border-[var(--brand-maroon)]/20 rounded-lg text-sm text-[var(--brand-maroon)] focus:outline-none focus:ring-2 focus:ring-[var(--brand-gold-1)]"
//                               >
//                                 <option value="All Prices">All Prices</option>
//                                 <option value="Under ₹50k">Under ₹50,000</option>
//                                 <option value="₹50k - ₹1L">₹50,000 - ₹1,00,000</option>
//                                 <option value="Over ₹1L">Over ₹1,00,000</option>
//                               </select>
//                             </div>

//                             <div>
//                               <label className="text-xs font-semibold text-[var(--brand-maroon)]/70 uppercase tracking-wider mb-1 block">Design Style</label>
//                               <select
//                                 value={selectedStyle}
//                                 onChange={(e) => setSelectedStyle(e.target.value)}
//                                 className="w-full px-3 py-2 bg-[var(--brand-ivory)]/50 border border-[var(--brand-maroon)]/20 rounded-lg text-sm text-[var(--brand-maroon)] focus:outline-none focus:ring-2 focus:ring-[var(--brand-gold-1)]"
//                               >
//                                 <option value="All">All Styles</option>
//                                 <option value="Traditional">Traditional</option>
//                                 <option value="Modern">Modern</option>
//                                 <option value="Minimalist">Minimalist</option>
//                                 <option value="Casual">Casual</option>
//                                 <option value="Bridal">Bridal</option>
//                               </select>
//                             </div>

//                             <div>
//                               <label className="text-xs font-semibold text-[var(--brand-maroon)]/70 uppercase tracking-wider mb-1 block">Metal Color</label>
//                               <select
//                                 value={selectedMetalColor}
//                                 onChange={(e) => setSelectedMetalColor(e.target.value)}
//                                 className="w-full px-3 py-2 bg-[var(--brand-ivory)]/50 border border-[var(--brand-maroon)]/20 rounded-lg text-sm text-[var(--brand-maroon)] focus:outline-none focus:ring-2 focus:ring-[var(--brand-gold-1)]"
//                               >
//                                 <option value="All">All Colors</option>
//                                 <option value="Yellow Gold">Yellow Gold</option>
//                                 <option value="Rose Gold">Rose Gold</option>
//                                 <option value="White Gold">White Gold</option>
//                                 <option value="Platinum">Platinum</option>
//                               </select>
//                             </div>
//                           </div>
//                         </div>
//                       )}
//                     </div>
//                   </div>

//                 </div>
//               </div>

//               {/* ── Active Filters Banner ── */}
//               {(() => {
//                 const activeFilters: { label: string; onRemove: () => void }[] = [];

//                 if (selectedCategory !== "all")
//                   activeFilters.push({ label: `Category: ${selectedCategory.charAt(0).toUpperCase() + selectedCategory.slice(1)}`, onRemove: () => setSelectedCategory("all") });
//                 if (selectedMetals !== "All")
//                   activeFilters.push({ label: `Metal: ${selectedMetals}`, onRemove: () => setSelectedMetals("All") });
//                 if (selectedAgeGroup !== "All")
//                   activeFilters.push({ label: `Age: ${selectedAgeGroup}`, onRemove: () => setSelectedAgeGroup("All") });
//                 if (selectedGender !== "All")
//                   activeFilters.push({ label: `Gender: ${selectedGender}`, onRemove: () => setSelectedGender("All") });
//                 if (selectedWeight !== "All Weights")
//                   activeFilters.push({ label: `Weight: ${selectedWeight}`, onRemove: () => setSelectedWeight("All Weights") });
//                 if (selectedPrice !== "All Prices")
//                   activeFilters.push({ label: `Price: ${selectedPrice}`, onRemove: () => setSelectedPrice("All Prices") });
//                 if (selectedStyle !== "All")
//                   activeFilters.push({ label: `Style: ${selectedStyle}`, onRemove: () => setSelectedStyle("All") });
//                 if (selectedMetalColor !== "All")
//                   activeFilters.push({ label: `Color: ${selectedMetalColor}`, onRemove: () => setSelectedMetalColor("All") });
//                 if (debouncedSearchQuery)
//                   activeFilters.push({ label: `Search: "${debouncedSearchQuery}"`, onRemove: () => { setSearchQuery(""); setDebouncedSearchQuery(""); } });

//                 if (activeFilters.length === 0) return null;

//                 return (
//                   <div className="flex flex-wrap items-center gap-2 mt-3 mb-1 px-2 py-2.5 rounded-xl bg-[var(--brand-ivory)]/60 border border-[var(--brand-maroon)]/10">
//                     <span className="text-xs font-semibold text-[var(--brand-maroon)]/50 uppercase tracking-wider pl-1 shrink-0">
//                       Active filters:
//                     </span>
//                     {activeFilters.map((f) => (
//                       <button
//                         key={f.label}
//                         onClick={f.onRemove}
//                         className="inline-flex items-center gap-1.5 pl-3 pr-2 py-1 rounded-full bg-[var(--brand-maroon)] text-[var(--brand-gold-1)] text-xs font-semibold hover:bg-[var(--brand-maroon)]/80 transition-all cursor-pointer group"
//                       >
//                         {f.label}
//                         <span className="w-4 h-4 rounded-full bg-white/20 group-hover:bg-white/30 flex items-center justify-center transition-colors">
//                           <X className="w-2.5 h-2.5 text-white" />
//                         </span>
//                       </button>
//                     ))}
//                     <button
//                       onClick={() => {
//                         setSelectedCategory("all");
//                         setSelectedMetals("All");
//                         setSelectedAgeGroup("All");
//                         setSelectedGender("All");
//                         setSelectedWeight("All Weights");
//                         setSelectedPrice("All Prices");
//                         setSelectedStyle("All");
//                         setSelectedMetalColor("All");
//                         setSearchQuery("");
//                         setDebouncedSearchQuery("");
//                       }}
//                       className="ml-auto text-xs font-semibold text-[var(--brand-maroon)]/50 hover:text-[var(--brand-maroon)] transition-colors cursor-pointer underline underline-offset-2 shrink-0"
//                     >
//                       Clear all
//                     </button>
//                   </div>
//                 );
//               })()}

//               <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 mt-4">
//                 {filteredProducts.map((product) => (
//                   <div
//                     key={product.id}
//                     className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 group flex flex-col"
//                   >
//                     <div className="relative aspect-square overflow-hidden">
//                       <ImageWithFallback
//                         src={product?.image}
//                         alt={product.name}
//                         className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
//                       />
//                       <button className="absolute top-4 right-4 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white transition-all group/heart cursor-pointer">
//                         <Heart
//                           className={`w-5 h-5 transition-all ${wishlist.has(product.id)
//                             ? "fill-red-500 text-red-500"
//                             : "text-[var(--brand-maroon)] group-hover/heart:fill-red-500 group-hover/heart:text-red-500"
//                             }`}
//                           onClick={(e) => {
//                             e.stopPropagation();
//                             requireAuth(
//                               () => handleToggleWishlist(product.id),
//                               "Sign in to add this item to your wishlist"
//                             );
//                           }}
//                         />
//                       </button>
//                       {product.popular && (
//                         <div className="absolute top-4 left-4 bg-[var(--brand-gold-1)] text-[var(--brand-maroon)] px-3 py-1.5 rounded-lg font-semibold text-xs tracking-wider uppercase animate-blink flex items-center gap-1.5 shadow-md z-10">
//                           <Sparkles className="w-3.5 h-3.5 fill-[var(--brand-maroon)] text-[var(--brand-maroon)]" />
//                           Popular
//                         </div>
//                       )}
//                       {/* <div className="absolute bottom-4 left-4 bg-white/90 text-[var(--brand-maroon)] px-3 py-1.5 rounded-lg font-semibold text-xs tracking-wider uppercase shadow-sm">
//                         {product.category}
//                       </div> */}
//                     </div>
//                     <div className="p-5 flex flex-col flex-1">
//                       <h3 className="font-semibold text-xl text-[var(--brand-maroon)] mb-2 group-hover:text-[var(--brand-gold-1)] transition-colors duration-300">
//                         {product.name}
//                       </h3>
//                       <div className="flex items-center justify-between mb-3 flex-1">
//                         <span className="text-sm text-[var(--brand-maroon)]/60">
//                           {product.metal}
//                         </span>
//                         <span className="text-sm text-[var(--brand-maroon)]/60">
//                           {product.weight}
//                         </span>
//                       </div>
//                       <div className="flex items-center justify-between">
//                         {/* <span className="text-2xl font-bold text-[var(--brand-maroon)]">
//                         ₹{product.price.toLocaleString()}
//                       </span> */}
//                         {/* <button
//                           className="px-4 py-2 bg-[var(--brand-maroon)] text-white rounded-lg font-semibold hover:bg-[var(--brand-maroon)]/90 transition-colors text-sm cursor-pointer shadow-md hover:shadow-lg"
//                           onClick={() => {
//                             setSelectedProduct(product);
//                             setActiveImageIndex(0);
//                             setViewProduct(true);
//                           }}
//                         >
//                           View Details
//                         </button> */}
//                       </div>
//                     </div>
//                   </div>
//                 ))}
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//       <div className="mb-10 text-center flex flex-col items-center justify-center">
//         <p className="text-2xl font-semibold text-[var(--brand-maroon)]">
//           ✨ Our Exclusive Gold Collection is Coming Soon
//         </p>
//         <p className="mt-2 text-sm text-gray-500">
//           Crafted with timeless elegance. Stay tuned for our latest designs.
//         </p>
//       </div>
//       {/* View Product Details Modal */}
//       {viewproduct && selectedProduct && (
//         <div
//           className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn"
//           onClick={() => setViewProduct(false)}
//         >
//           <div
//             className="w-full max-w-4xl max-h-[90vh] bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col md:flex-row relative border border-[var(--brand-gold-1)]/30"
//             onClick={(e) => e.stopPropagation()}
//           >
//             {/* Close Button */}
//             <button
//               onClick={() => setViewProduct(false)}
//               className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-white/90 backdrop-blur-md flex items-center justify-center text-[var(--brand-maroon)] hover:bg-[var(--brand-maroon)] hover:text-white transition-all shadow-md cursor-pointer"
//               aria-label="Close details"
//             >
//               <X className="w-5 h-5" />
//             </button>

//             {/* Left Section: Image Gallery & Thumbnails */}
//             <div className="w-full md:w-1/2 p-6 bg-[#fcf9f2] flex flex-col justify-between border-b md:border-b-0 md:border-r border-[var(--brand-maroon)]/10">
//               {/* Main Product Image Container */}
//               <div className="relative aspect-square w-full rounded-2xl overflow-hidden shadow-md bg-white mb-4 border border-[var(--brand-maroon)]/10 group">
//                 <ImageWithFallback
//                   src={(selectedProduct.images && selectedProduct.images[activeImageIndex]) || selectedProduct.image}
//                   alt={selectedProduct.name}
//                   className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
//                 />

//                 {selectedProduct.popular && (
//                   <div className="absolute top-4 left-4 bg-[var(--brand-gold-1)] text-[var(--brand-maroon)] px-3 py-1 rounded-lg font-semibold text-xs tracking-wider uppercase flex items-center gap-1 shadow-md">
//                     <Sparkles className="w-3.5 h-3.5 fill-[var(--brand-maroon)] text-[var(--brand-maroon)]" />
//                     Popular Choice
//                   </div>
//                 )}
//               </div>

//               {/* Image Thumbnails Strip */}
//               {selectedProduct.images && selectedProduct.images.length > 1 && (
//                 <div className="flex items-center gap-3 overflow-x-auto p-1 scrollbar-hide">
//                   {selectedProduct.images.map((imgUrl: string, idx: number) => (
//                     <button
//                       key={idx}
//                       onClick={() => setActiveImageIndex(idx)}
//                       className={`relative w-16 h-16 rounded-xl overflow-hidden border-2 transition-all cursor-pointer flex-shrink-0 ${activeImageIndex === idx
//                         ? "border-[var(--brand-gold-1)] ring-2 ring-[var(--brand-gold-1)]/40 scale-105 shadow-md"
//                         : "border-transparent opacity-70 hover:opacity-100"
//                         }`}
//                     >
//                       <ImageWithFallback
//                         src={imgUrl}
//                         alt={`${selectedProduct.name} view ${idx + 1}`}
//                         className="w-full h-full object-cover"
//                       />
//                     </button>
//                   ))}
//                 </div>
//               )}
//             </div>

//             {/* Right Section: Details & Specifications */}
//             <div className="w-full md:w-1/2 p-6 md:p-8 flex flex-col justify-between overflow-y-auto">
//               <div>
//                 {/* Header Category & SKU */}
//                 <div className="flex items-center justify-between mb-2">
//                   <span className="text-xs font-semibold text-[var(--brand-gold-1)] uppercase tracking-widest bg-[var(--brand-gold-1)]/10 px-3 py-1 rounded-full border border-[var(--brand-gold-1)]/30">
//                     {selectedProduct.category}
//                   </span>
//                   <span className="text-xs text-[var(--brand-maroon)]/60 font-mono">
//                     SKU: {selectedProduct.sku || `PJ-00${selectedProduct.id}`}
//                   </span>
//                 </div>

//                 {/* Title */}
//                 <h2 className="text-2xl md:text-3xl font-bold text-[var(--brand-maroon)] mb-2">
//                   {selectedProduct.name}
//                 </h2>

//                 {/* Price Display */}
//                 {/* <div className="mb-6 flex items-baseline gap-2">
//                   <span className="text-3xl font-extrabold text-[var(--brand-maroon)]">
//                     ₹{selectedProduct.price.replace('~', '').trim()}
//                   </span>
//                   <span className="text-xs text-[var(--brand-maroon)]/60 font-medium">
//                     (Approx. Incl. GST)
//                   </span>
//                 </div> */}

//                 {/* Specs Grid */}
//                 <div className="grid grid-cols-2 gap-3 mb-6 bg-[var(--brand-ivory)]/40 p-4 rounded-2xl border border-[var(--brand-maroon)]/10 text-sm">
//                   <div>
//                     <span className="text-xs text-[var(--brand-maroon)]/60 block">Metal & Purity</span>
//                     <span className="font-semibold text-[var(--brand-maroon)]">{selectedProduct.metal}</span>
//                   </div>
//                   <div>
//                     <span className="text-xs text-[var(--brand-maroon)]/60 block">Gross Weight</span>
//                     <span className="font-semibold text-[var(--brand-maroon)]">{selectedProduct.weight}</span>
//                   </div>
//                   <div>
//                     <span className="text-xs text-[var(--brand-maroon)]/60 block">Design Style</span>
//                     <span className="font-semibold text-[var(--brand-maroon)]">{selectedProduct.style || "Traditional"}</span>
//                   </div>
//                   <div>
//                     <span className="text-xs text-[var(--brand-maroon)]/60 block">Metal Color</span>
//                     <span className="font-semibold text-[var(--brand-maroon)]">{selectedProduct.metalColor || "Yellow Gold"}</span>
//                   </div>
//                   {selectedProduct.purity && (
//                     <div className="col-span-2 border-t border-[var(--brand-maroon)]/10 pt-2 mt-1">
//                       <span className="text-xs text-[var(--brand-maroon)]/60 block">Certification</span>
//                       <span className="font-semibold text-[var(--brand-maroon)] flex items-center gap-1">
//                         <ShieldCheck className="w-4 h-4 text-emerald-600 inline" /> {selectedProduct.purity}
//                       </span>
//                     </div>
//                   )}
//                 </div>

//                 {/* Description */}
//                 {selectedProduct.description && (
//                   <div className="mb-6">
//                     <h4 className="text-xs font-bold text-[var(--brand-maroon)] uppercase tracking-wider mb-1">
//                       Product Overview
//                     </h4>
//                     <p className="text-sm text-[var(--brand-maroon)]/70 leading-relaxed">
//                       {selectedProduct.description}
//                     </p>
//                   </div>
//                 )}

//                 {/* Trust Highlights */}
//                 <div className="grid grid-cols-3 gap-2 py-3 border-y border-[var(--brand-maroon)]/10 mb-6 text-center text-xs text-[var(--brand-maroon)]">
//                   <div className="flex flex-col items-center gap-1">
//                     <ShieldCheck className="w-5 h-5 text-[var(--brand-gold-1)]" />
//                     <span>100% BIS Hallmarked</span>
//                   </div>
//                   <div className="flex flex-col items-center gap-1">
//                     <Truck className="w-5 h-5 text-[var(--brand-gold-1)]" />
//                     <span>Insured Express Delivery</span>
//                   </div>
//                   <div className="flex flex-col items-center gap-1">
//                     <Award className="w-5 h-5 text-[var(--brand-gold-1)]" />
//                     <span>Lifetime Buyback</span>
//                   </div>
//                 </div>
//               </div>

//               {/* Action Buttons */}
//               {/* Enquiry Form - Slide-in Panel */}
//               {showEnquiry ? (
//                 <div className="border border-[var(--brand-gold-1)]/30 rounded-2xl p-5 bg-[var(--brand-ivory)]/40 mt-2">
//                   {enquirySuccess ? (
//                     <div className="flex flex-col items-center justify-center gap-3 py-4 text-center">
//                       <div className="w-14 h-14 rounded-full bg-emerald-100 flex items-center justify-center">
//                         <Check className="w-7 h-7 text-emerald-600" />
//                       </div>
//                       <p className="font-semibold text-[var(--brand-maroon)] text-lg">Enquiry Submitted!</p>
//                       <p className="text-sm text-[var(--brand-maroon)]/60">Our team will reach out to you shortly regarding <span className="font-medium text-[var(--brand-maroon)]">{selectedProduct.name}</span>.</p>
//                     </div>
//                   ) : (
//                     <>
//                       <div className="flex items-center justify-between mb-4">
//                         <h4 className="font-bold text-[var(--brand-maroon)] text-sm uppercase tracking-wider">Send Enquiry</h4>
//                         <button onClick={() => { setShowEnquiry(false); setEnquiryError(""); }} className="text-[var(--brand-maroon)]/50 hover:text-[var(--brand-maroon)] transition-colors cursor-pointer">
//                           <X className="w-4 h-4" />
//                         </button>
//                       </div>

//                       <div className="space-y-3">
//                         <div>
//                           <label className="text-xs font-semibold text-[var(--brand-maroon)]/70 block mb-1">Full Name *</label>
//                           <input
//                             type="text"
//                             value={enquiryName}
//                             onChange={(e) => setEnquiryName(e.target.value)}
//                             placeholder="e.g. Ramesh Kumar"
//                             className="w-full px-4 py-2.5 rounded-xl border border-[var(--brand-maroon)]/20 bg-white text-sm text-[var(--brand-maroon)] placeholder-[var(--brand-maroon)]/40 focus:outline-none focus:ring-2 focus:ring-[var(--brand-gold-1)] transition-all"
//                           />
//                         </div>
//                         <div>
//                           <label className="text-xs font-semibold text-[var(--brand-maroon)]/70 block mb-1">Phone Number *</label>
//                           <div className="relative">
//                             <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-[var(--brand-maroon)]/60 font-medium">+91</span>
//                             <input
//                               type="tel"
//                               value={enquiryPhone}
//                               onChange={(e) => setEnquiryPhone(e.target.value.replace(/\D/g, "").slice(0, 10))}
//                               placeholder="9876543210"
//                               className="w-full pl-12 pr-4 py-2.5 rounded-xl border border-[var(--brand-maroon)]/20 bg-white text-sm text-[var(--brand-maroon)] placeholder-[var(--brand-maroon)]/40 focus:outline-none focus:ring-2 focus:ring-[var(--brand-gold-1)] transition-all"
//                             />
//                           </div>
//                         </div>

//                         {enquiryError && (
//                           <p className="text-xs text-red-500 font-medium">{enquiryError}</p>
//                         )}

//                         <p className="text-xs text-[var(--brand-maroon)]/50">
//                           Enquiry for: <span className="font-semibold text-[var(--brand-maroon)]">{selectedProduct.name}</span> ({selectedProduct.sku})
//                         </p>

//                         <button
//                           onClick={handleSubmitEnquiry}
//                           disabled={enquirySubmitting}
//                           className="w-full py-3 rounded-xl bg-[var(--brand-maroon)] text-white font-semibold text-sm flex items-center justify-center gap-2 hover:bg-[var(--brand-maroon)]/90 transition-all disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer shadow-md"
//                         >
//                           {enquirySubmitting ? (
//                             <span className="animate-pulse">Submitting...</span>
//                           ) : (
//                             <><Phone className="w-4 h-4 text-[var(--brand-gold-1)]" /> Submit Enquiry</>
//                           )}
//                         </button>
//                       </div>
//                     </>
//                   )}
//                 </div>
//               ) : (
//                 <div className="flex items-center gap-3">
//                   <button
//                     onClick={(e) => {
//                       e.stopPropagation();
//                       requireAuth(
//                         () => handleToggleWishlist(selectedProduct.id),
//                         "Sign in to add this item to your wishlist"
//                       );
//                     }}
//                     className={`flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-xl border font-semibold text-sm transition-all cursor-pointer ${wishlist.has(selectedProduct.id)
//                       ? "bg-red-50 border-red-200 text-red-600 hover:bg-red-100"
//                       : "border-[var(--brand-maroon)]/20 text-[var(--brand-maroon)] hover:bg-[var(--brand-maroon)]/5"
//                       }`}
//                   >
//                     <Heart className={`w-4 h-4 ${wishlist.has(selectedProduct.id) ? "fill-red-500 text-red-500" : ""}`} />
//                     {wishlist.has(selectedProduct.id) ? "In Wishlist" : "Add to Wishlist"}
//                   </button>

//                   <button
//                     onClick={() => {
//                       requireAuth(
//                         () => { setShowEnquiry(true); setEnquiryError(""); },
//                         "Sign in to send an enquiry for this product"
//                       );
//                     }}
//                     className="flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[var(--brand-maroon)] text-white font-semibold text-sm hover:bg-[var(--brand-maroon)]/90 transition-all shadow-md cursor-pointer"
//                   >
//                     <Phone className="w-4 h-4 text-[var(--brand-gold-1)]" />
//                     Inquire Now
//                   </button>
//                 </div>
//               )}
//             </div>
//           </div>
//         </div>
//       )}    </div>
//   );
// }

// "use client";

// import { useState, useMemo, useEffect } from "react";
// import { Heart, Filter, SlidersHorizontal, Search, Sparkles, X, ShieldCheck, Award, Truck, Check, Phone } from "lucide-react";
// import { ImageWithFallback } from "./figma/ImageWithFallback";
// import { m } from "framer-motion";
// import { useAuth } from "@/providers/AuthProvider";
// import { wishlistService } from "@/services/wishlistService";

// export default function Catalogue() {
//   const { requireAuth } = useAuth();
//   const [showFilters, setShowFilters] = useState(false);
//   const [selectedCategory, setSelectedCategory] = useState("all");
//   const [searchQuery, setSearchQuery] = useState("");
//   const [debouncedSearchQuery, setDebouncedSearchQuery] = useState("");
//   const [selectedMetals, setSelectedMetals] = useState<string>("All");
//   const [selectedWeight, setSelectedWeight] = useState("All Weights");
//   const [selectedPrice, setSelectedPrice] = useState("All Prices");
//   const [selectedStyle, setSelectedStyle] = useState("All");
//   const [selectedMetalColor, setSelectedMetalColor] = useState("All");
//   const [selectedAgeGroup, setSelectedAgeGroup] = useState("All");
//   const [selectedGender, setSelectedGender] = useState("All");
//   // Wishlist state (set of product IDs)
//   const [wishlist, setWishlist] = useState<Set<number>>(new Set());

//   const [viewproduct, setViewProduct] = useState(false);
//   const [selectedProduct, setSelectedProduct] = useState<any>(null);
//   const [activeImageIndex, setActiveImageIndex] = useState<number>(0);

//   // Enquiry form state
//   const [showEnquiry, setShowEnquiry] = useState(false);
//   const [enquiryName, setEnquiryName] = useState("");
//   const [enquiryPhone, setEnquiryPhone] = useState("");
//   const [enquirySubmitting, setEnquirySubmitting] = useState(false);
//   const [enquirySuccess, setEnquirySuccess] = useState(false);
//   const [enquiryError, setEnquiryError] = useState("");

//   useEffect(() => {
//     const handler = setTimeout(() => {
//       setDebouncedSearchQuery(searchQuery);
//     }, 300);
//     return () => {
//       clearTimeout(handler);
//     };
//   }, [searchQuery]);

//   // Submit Enquiry API function
//   // Backend: POST http://localhost:3005/api/v1/enquiry
//   // Table: enquiries(id, customer_name, phone_number, product_id, product_name, product_sku, created_at)
//   const handleSubmitEnquiry = async () => {
//     if (!enquiryName.trim()) {
//       setEnquiryError("Please enter your name.");
//       return;
//     }
//     if (!/^[6-9]\d{9}$/.test(enquiryPhone.trim())) {
//       setEnquiryError("Please enter a valid 10-digit Indian mobile number.");
//       return;
//     }
//     setEnquiryError("");
//     setEnquirySubmitting(true);
//     try {
//       const res = await fetch("http://localhost:3005/api/v1/enquiry", {
//         method: "POST",
//         credentials: "include",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({
//           customer_name: enquiryName.trim(),
//           phone_number: enquiryPhone.trim(),
//           product_id: selectedProduct?.id,
//           product_name: selectedProduct?.name,
//           product_sku: selectedProduct?.sku,
//         }),
//       });
//       if (!res.ok) throw new Error("Failed to submit enquiry");
//       setEnquirySuccess(true);
//       setEnquiryName("");
//       setEnquiryPhone("");
//       setTimeout(() => {
//         setEnquirySuccess(false);
//         setShowEnquiry(false);
//       }, 3000);
//     } catch (err) {
//       setEnquiryError("Something went wrong. Please try again.");
//     } finally {
//       setEnquirySubmitting(false);
//     }
//   };


//   useEffect(() => {
//     const fetchWishlist = async () => {
//       try {
//         const res = await wishlistService.getWishlist();
//         if (res.ok) {
//           const data = await res.json();
//           const id = data.data.map((item: any) => item.id);
//           setWishlist(new Set(id || []));
//         }
//       } catch (err) {
//         console.error('Failed to fetch wishlist', err);
//       }
//     };
//     fetchWishlist();
//   }, []);

//   const handleToggleWishlist = async (productId: number) => {
//     // Find the complete product object
//     const product = products.find((p) => p.id === productId);

//     if (!product) {
//       console.error("Product not found");
//       return;
//     }

//     // Optimistic update
//     setWishlist(prev => {
//       const newSet = new Set(prev);

//       if (newSet.has(productId)) {
//         newSet.delete(productId);
//       } else {
//         newSet.add(productId);
//       }

//       return newSet;
//     });

//     try {
//       const data = await wishlistService.toggleWishlist(
//         productId,
//         product
//       );

//       if (!data.success) {
//         setWishlist(prev => {
//           const newSet = new Set(prev);

//           if (newSet.has(productId)) {
//             newSet.delete(productId);
//           } else {
//             newSet.add(productId);
//           }

//           return newSet;
//         });
//       }
//     } catch (err) {
//       console.error("Failed to toggle wishlist", err);

//       // Revert optimistic update
//       setWishlist(prev => {
//         const newSet = new Set(prev);

//         if (newSet.has(productId)) {
//           newSet.delete(productId);
//         } else {
//           newSet.add(productId);
//         }

//         return newSet;
//       });
//     }
//   };

//   const categories = [
//     "All",
//     "Rings",
//     "Necklaces",
//     "Earrings",
//     "Bangles"
//   ];
//   const metalTypes = [
//     "All",
//     "Gold 22K",
//     "Gold 24K",
//     "Gold 18K",
//     "Silver",
//     "Diamond",
//   ];

//   const ageGroups = ["All", "Kids", "Teen", "Adult", "Senior"];
//   const genders = ["All", "Men", "Women", "Uni"];

//   const products = [
//     // =========================
//     // Necklaces
//     // =========================
//     {
//       id: 1,
//       name: "Traditional Gold Necklace",
//       price: "~1,25,000",
//       weight: "",
//       metal: "Gold 22K",
//       style: "Traditional",
//       metalColor: "Yellow Gold",
//       ageGroup: "Adult",
//       gender: "Women",
//       image: "/images/necklace_home.jpeg",
//       category: "Necklaces",
//       popular: true,
//       wishlisted: true,
//       sku: "PJ-NCK-204",
//       purity: "22K 916 BIS Hallmarked",
//       makingCharges: "14%",
//       description:
//         "A heritage temple design gold necklace featuring detailed peacock carving and ruby stone accents, handcrafted by master artisans.",
//     },
//     {
//       id: 7,
//       name: "Necklace",
//       price: "~78,000",
//       weight: "",
//       metal: "Gold 22k",
//       style: "Minimalist",
//       metalColor: "Gold",
//       ageGroup: "Adult",
//       gender: "Unisex",
//       image: "/images/necklace_4.jpeg",
//       category: "Necklaces",
//       popular: false,
//       wishlisted: false,
//       sku: "PJ-PLT-601",
//       purity: "Pt 950 Platinum & VVS Diamond",
//       makingCharges: "15%",
//       description:
//         "Pure Pt 950 platinum band featuring a certified VVS solitaire diamond, offering understated luxury and durability.",
//     },
//     {
//       id: 8,
//       name: "Necklace",
//       price: "~78,000",
//       weight: "",
//       metal: "Gold 22k",
//       style: "Minimalist",
//       metalColor: "Gold",
//       ageGroup: "Adult",
//       gender: "Unisex",
//       image: "/images/necklace_5.jpeg",
//       category: "Necklaces",
//       popular: false,
//       wishlisted: false,
//       sku: "PJ-PLT-601",
//       purity: "Pt 950 Platinum & VVS Diamond",
//       makingCharges: "15%",
//       description:
//         "Pure Pt 950 platinum band featuring a certified VVS solitaire diamond, offering understated luxury and durability.",
//     },
//     {
//       id: 9,
//       name: "Necklace",
//       price: "~78,000",
//       weight: "",
//       metal: "Gold 22k",
//       style: "Minimalist",
//       metalColor: "Gold",
//       ageGroup: "Adult",
//       gender: "Unisex",
//       image: "/images/necklace_6.jpeg",
//       category: "Necklaces",
//       popular: false,
//       wishlisted: false,
//       sku: "PJ-PLT-601",
//       purity: "Pt 950 Platinum & VVS Diamond",
//       makingCharges: "15%",
//       description:
//         "Pure Pt 950 platinum band featuring a certified VVS solitaire diamond, offering understated luxury and durability.",
//     },
//     {
//       id: 10,
//       name: "Necklace",
//       price: "~78,000",
//       weight: "",
//       metal: "Gold 22k",
//       style: "Minimalist",
//       metalColor: "Gold",
//       ageGroup: "Adult",
//       gender: "Unisex",
//       image: "/images/necklace_7.jpeg",
//       category: "Necklaces",
//       popular: false,
//       wishlisted: false,
//       sku: "PJ-PLT-601",
//       purity: "Pt 950 Platinum & VVS Diamond",
//       makingCharges: "15%",
//       description:
//         "Pure Pt 950 platinum band featuring a certified VVS solitaire diamond, offering understated luxury and durability.",
//     },

//     // =========================
//     // Earrings
//     // =========================
//     {
//       id: 2,
//       name: "Pearl Drop Earrings",
//       price: "~28,000",
//       weight: "",
//       metal: "Gold 22K",
//       style: "Casual",
//       metalColor: "Yellow Gold",
//       ageGroup: "Teen",
//       gender: "Women",
//       image: "/images/earrings_2.png",
//       category: "Earrings",
//       popular: false,
//       wishlisted: false,
//       sku: "PJ-ERG-302",
//       purity: "22K BIS Hallmarked",
//       makingCharges: "10%",
//       description:
//         "Graceful natural freshwater pearl drop earrings set in 22K yellow gold. Lightweight and ideal for both festive and everyday sophistication.",
//     },
//     {
//       id: 6,
//       name: "Earring",
//       price: "~78,000",
//       weight: "",
//       metal: "Gold 22k",
//       style: "Minimalist",
//       metalColor: "Gold",
//       ageGroup: "Adult",
//       gender: "Unisex",
//       image: "/images/earring_4.jpeg",
//       category: "Earrings",
//       popular: false,
//       wishlisted: false,
//       sku: "PJ-PLT-601",
//       purity: "Pt 950 Platinum & VVS Diamond",
//       makingCharges: "15%",
//       description:
//         "Pure Pt 950 platinum band featuring a certified VVS solitaire diamond, offering understated luxury and durability.",
//     },

//     {
//       id: 11,
//       name: "Earring",
//       price: "~78,000",
//       weight: "",
//       metal: "Gold 22k",
//       style: "Minimalist",
//       metalColor: "Gold",
//       ageGroup: "Adult",
//       gender: "Unisex",
//       image: "/images/earring_3.jpeg",
//       category: "Earrings",
//       popular: false,
//       wishlisted: false,
//       sku: "PJ-PLT-601",
//       purity: "Pt 950 Platinum & VVS Diamond",
//       makingCharges: "15%",
//       description:
//         "Pure Pt 950 platinum band featuring a certified VVS solitaire diamond, offering understated luxury and durability.",
//     },

//     // =========================
//     // Rings
//     // =========================
//     {
//       id: 4,
//       name: "Designer Gold Bangles",
//       price: "~95,000",
//       weight: "",
//       metal: "Gold 22K",
//       style: "Modern",
//       metalColor: "Yellow Gold",
//       ageGroup: "Adult",
//       gender: "Women",
//       image: "/images/bangles_home.jpeg",
//       category: "Bangles",
//       popular: false,
//       wishlisted: true,
//       sku: "PJ-BNG-505",
//       purity: "22K 916 BIS Hallmarked",
//       makingCharges: "11%",
//       description:
//         "Set of 2 designer gold bangles featuring precision geometric laser etching and a secure hinged lock.",
//     },
//     {
//       id: 0,
//       name: "Elegant Diamond Ring",
//       price: "~45,000",
//       weight: "",
//       metal: "Diamond",
//       style: "Minimalist",
//       metalColor: "Yellow Gold",
//       ageGroup: "Adult",
//       gender: "Women",
//       image:
//         "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=600&h=600&fit=crop",
//       category: "Rings",
//       popular: true,
//       wishlisted: false,
//       sku: "PJ-RNG-101",
//       purity: "22K (916) BIS Hallmarked",
//       makingCharges: "12%",
//       description:
//         "Exquisitely handcrafted 22K gold ring set with a brilliant solitaire diamond. Designed for timeless elegance and comfortable daily wear.",
//     },

//     // =========================
//     // Bangles
//     // =========================

//     // =========================
//     // Bridal
//     // =========================
//   ];
//   const filteredProducts = useMemo(() => {
//     return products.filter((product) => {
//       const matchesCategory =
//         selectedCategory === "all" ||
//         product.category.toLowerCase() === selectedCategory;

//       const matchesSearch = product.name
//         .toLowerCase()
//         .includes(debouncedSearchQuery.toLowerCase());

//       const matchesMetal =
//         selectedMetals === 'All' || selectedMetals.includes(product.metal);

//       let matchesWeight = true;
//       if (selectedWeight !== "All Weights") {
//         const weightVal = parseFloat(product.weight);
//         if (selectedWeight === "0-5g") matchesWeight = weightVal >= 0 && weightVal <= 5;
//         else if (selectedWeight === "5-10g") matchesWeight = weightVal > 5 && weightVal <= 10;
//         else if (selectedWeight === "10-20g") matchesWeight = weightVal > 10 && weightVal <= 20;
//         else if (selectedWeight === "20g+") matchesWeight = weightVal > 20;
//       }

//       const matchesStyle = selectedStyle === "All" || product.style === selectedStyle;
//       const matchesMetalColor = selectedMetalColor === "All" || product.metalColor === selectedMetalColor;

//       let matchesPrice = true;
//       if (selectedPrice !== "All Prices") {
//         const priceVal = parseFloat(product.price.replace(/[^0-9]/g, ''));
//         if (selectedPrice === "Under ₹50k") matchesPrice = priceVal < 50000;
//         else if (selectedPrice === "₹50k - ₹1L") matchesPrice = priceVal >= 50000 && priceVal <= 100000;
//         else if (selectedPrice === "Over ₹1L") matchesPrice = priceVal > 100000;
//       }

//       const matchesAgeGroup = selectedAgeGroup === "All" || product.ageGroup === selectedAgeGroup;
//       const matchesGender = selectedGender === "All" || product.gender === selectedGender;

//       return matchesCategory && matchesSearch && matchesMetal && matchesWeight && matchesStyle && matchesMetalColor && matchesPrice && matchesAgeGroup && matchesGender;
//     });
//   }, [selectedCategory, debouncedSearchQuery, selectedMetals, selectedWeight, selectedPrice, selectedStyle, selectedMetalColor, selectedAgeGroup, selectedGender]);

//   return (
//     <div className="min-h-screen">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
//         {/* Header */}
//         <div className="mb-6 sm:mb-8">
//           <h1 className="font-bold text-3xl sm:text-4xl lg:text-5xl text-[var(--brand-maroon)] mb-2 sm:mb-3">
//             Our Collections
//           </h1>
//           <p className="text-sm sm:text-lg text-[var(--brand-maroon)]/70">
//             Explore our exquisite range of handcrafted jewellery
//           </p>
//         </div>

//         {/* Filter Bar */}

//         <div>
//           <div className="bg-white rounded-2xl p-3 sm:p-4 shadow-md mb-6 sm:mb-8 flex flex-wrap items-center gap-3 sm:gap-4 z-20">
//             <button
//               onClick={() => setShowFilters(!showFilters)}
//               className="lg:hidden flex items-center justify-center space-x-2 px-4 py-2 bg-[var(--brand-maroon)] text-white rounded-xl hover:bg-[var(--brand-maroon)]/90 transition-colors shrink-0 cursor-pointer"
//             >
//               <SlidersHorizontal className="w-4 h-4" />
//               <span className="font-semibold text-sm">Filters</span>
//             </button>

//             <div className="flex-1 min-w-[140px] order-3 lg:order-none basis-full sm:basis-auto sm:max-w-md">
//               <div className="relative">
//                 <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[var(--brand-maroon)]/40" />
//                 <input
//                   type="text"
//                   placeholder="Search products..."
//                   value={searchQuery}
//                   onChange={(e) => setSearchQuery(e.target.value)}
//                   className="w-full pl-10 pr-4 py-2 bg-[var(--brand-ivory)]/50 border border-[var(--brand-maroon)]/20 rounded-xl text-[var(--brand-maroon)] focus:outline-none focus:ring-2 focus:ring-[var(--brand-gold-1)] placeholder-[var(--brand-maroon)]/50"
//                 />
//               </div>
//             </div>

//             <div className="text-sm sm:text-base text-[var(--brand-maroon)]/70 ml-auto lg:ml-0 shrink-0">
//               Showing{" "}
//               <span className="font-semibold text-[var(--brand-maroon)]">
//                 {filteredProducts.length}
//               </span>{" "}
//               products
//             </div>
//           </div>

//           <div className="grid lg:grid-cols-4 gap-6 lg:gap-8">
//             {/* Sidebar Filters */}
//             <div
//               className={`lg:col-span-1 ${showFilters ? "block" : "hidden lg:block"}`}
//             >
//               <div className="bg-white rounded-2xl p-5 sm:p-6 shadow-lg lg:sticky lg:top-30">
//                 <div className="flex items-center justify-between mb-4 lg:hidden">
//                   <h3 className="font-semibold text-lg text-[var(--brand-maroon)]">
//                     Filters
//                   </h3>
//                   <button
//                     onClick={() => setShowFilters(false)}
//                     className="w-8 h-8 rounded-full bg-[var(--brand-ivory)]/60 flex items-center justify-center text-[var(--brand-maroon)] cursor-pointer"
//                     aria-label="Close filters"
//                   >
//                     <X className="w-4 h-4" />
//                   </button>
//                 </div>
//                 {/* Categories */}
//                 <div className="mb-6 sm:mb-8">
//                   <h3 className="font-semibold text-lg sm:text-xl text-[var(--brand-maroon)] mb-3 sm:mb-4">
//                     Category
//                   </h3>
//                   <div className="space-y-2">
//                     {metalTypes.map((metal) => (
//                       <label
//                         key={metal}
//                         className="flex items-center space-x-3 cursor-pointer group"
//                       >
//                         <input
//                           type="radio"
//                           checked={selectedMetals.includes(metal)}
//                           onChange={(e) => {

//                             setSelectedMetals(metal);

//                           }}
//                           className="w-4 h-4 text-[var(--brand-maroon)] rounded focus:ring-[var(--brand-gold-1)]"
//                         />
//                         <span className="text-sm sm:text-base text-[var(--brand-maroon)]/70 group-hover:text-[var(--brand-maroon)] transition-colors">
//                           {metal}
//                         </span>
//                       </label>
//                     ))}
//                   </div>
//                 </div>


//                 {/* Metal Type */}

//                 {/* Age Group */}
//                 <div className="mb-6 sm:mb-8">
//                   <h3 className="font-semibold text-lg sm:text-xl text-[var(--brand-maroon)] mb-3 sm:mb-4">
//                     Age Group
//                   </h3>
//                   <select
//                     value={selectedAgeGroup}
//                     onChange={(e) => setSelectedAgeGroup(e.target.value)}
//                     className="w-full px-4 py-2 bg-[var(--brand-ivory)]/50 border border-[var(--brand-maroon)]/20 rounded-xl text-[var(--brand-maroon)] focus:outline-none focus:ring-2 focus:ring-[var(--brand-gold-1)]"
//                   >
//                     {ageGroups.map((age) => (
//                       <option key={age} value={age}>{age}</option>
//                     ))}
//                   </select>
//                 </div>

//                 {/* Gender */}
//                 <div className="mb-6 sm:mb-8">
//                   <h3 className="font-semibold text-lg sm:text-xl text-[var(--brand-maroon)] mb-3 sm:mb-4">
//                     Gender
//                   </h3>
//                   <select
//                     value={selectedGender}
//                     onChange={(e) => setSelectedGender(e.target.value)}
//                     className="w-full px-4 py-2 bg-[var(--brand-ivory)]/50 border border-[var(--brand-maroon)]/20 rounded-xl text-[var(--brand-maroon)] focus:outline-none focus:ring-2 focus:ring-[var(--brand-gold-1)]"
//                   >
//                     {genders.map((g) => (
//                       <option key={g} value={g}>{g}</option>
//                     ))}
//                   </select>
//                 </div>

//                 {/* Weight Range */}
//                 <div>
//                   <h3 className="font-semibold text-lg sm:text-xl text-[var(--brand-maroon)] mb-3 sm:mb-4">
//                     Weight
//                   </h3>
//                   <select
//                     value={selectedWeight}
//                     onChange={(e) => setSelectedWeight(e.target.value)}
//                     className="w-full px-4 py-2 bg-[var(--brand-ivory)]/50 border border-[var(--brand-maroon)]/20 rounded-xl text-[var(--brand-maroon)] focus:outline-none focus:ring-2 focus:ring-[var(--brand-gold-1)]"
//                   >
//                     <option value="All Weights">All Weights</option>
//                     <option value="0-5g">0-5g</option>
//                     <option value="5-10g">5-10g</option>
//                     <option value="10-20g">10-20g</option>
//                     <option value="20g+">20g+</option>
//                   </select>
//                 </div>

//                 <button
//                   onClick={() => setShowFilters(false)}
//                   className="lg:hidden w-full mt-6 py-3 rounded-xl bg-[var(--brand-maroon)] text-white font-semibold text-sm cursor-pointer"
//                 >
//                   Apply Filters
//                 </button>
//               </div>
//             </div>

//             {/* Product Grid */}
//             <div className="lg:col-span-3">



//               {/* product grid filter bar */}
//               <div className="rounded-full z-30 bg-white">
//                 <div className="px-1 py-1">

//                   <div className="flex justify-between items-start gap-2">
//                     <div className="flex gap-1 overflow-x-auto scrollbar-hide p-2 -mx-1">
//                       {categories.map((category) => (
//                         <button
//                           key={category}
//                           onClick={() => setSelectedCategory(category.toLocaleLowerCase())}
//                           className={`
//                                  whitespace-nowrap
//                                  rounded-full
//                                  px-4 sm:px-6
//                                  py-2
//                                  sm:py-2.5
//                                  text-xs sm:text-sm
//                                  font-medium
//                                  transition-all
//                                  duration-300
//                                   border
//                                   cursor-pointer

//                          ${selectedCategory === category
//                               ? "bg-[var(--brand-gold-1)] border-[var(--brand-gold-1)] text-[var(--brand-maroon)] shadow-md scale-105"
//                               : "bg-white border-[var(--brand-maroon)]/10 text-[var(--brand-maroon)]/70 hover:border-[var(--brand-gold-1)] hover:bg-[var(--brand-gold-2)]/20"
//                             }
//                       `}
//                         >
//                           {category}
//                         </button>
//                       ))}
//                     </div>
//                     <div className="relative shrink-0">
//                       {/* <button
//                         onClick={() => setShowFilters(!showFilters)}
//                         className="hidden lg:flex items-center space-x-2 px-4 py-2 bg-[var(--brand-maroon)] text-white rounded-xl hover:bg-[var(--brand-maroon)]/90 transition-colors cursor-pointer"
//                       >
//                         <SlidersHorizontal className="w-4 h-4" />
//                         <span className="font-semibold text-sm">More Filters</span>
//                       </button> */}

//                       {showFilters && (
//                         <div className="fixed sm:absolute inset-x-4 bottom-4 sm:inset-x-auto sm:bottom-auto right-0 sm:top-full sm:mt-2 w-auto sm:w-72 bg-white rounded-xl shadow-xl border border-gray-100 p-4 z-50 max-h-[70vh] overflow-y-auto">
//                           <div className="flex items-center justify-between mb-3 sm:hidden">
//                             <span className="text-sm font-semibold text-[var(--brand-maroon)]">More Filters</span>
//                             <button onClick={() => setShowFilters(false)} className="w-7 h-7 rounded-full bg-[var(--brand-ivory)]/60 flex items-center justify-center text-[var(--brand-maroon)] cursor-pointer">
//                               <X className="w-4 h-4" />
//                             </button>
//                           </div>
//                           <div className="space-y-4">
//                             <div>
//                               <label className="text-xs font-semibold text-[var(--brand-maroon)]/70 uppercase tracking-wider mb-1 block">Price Range</label>
//                               <select
//                                 value={selectedPrice}
//                                 onChange={(e) => setSelectedPrice(e.target.value)}
//                                 className="w-full px-3 py-2 bg-[var(--brand-ivory)]/50 border border-[var(--brand-maroon)]/20 rounded-lg text-sm text-[var(--brand-maroon)] focus:outline-none focus:ring-2 focus:ring-[var(--brand-gold-1)]"
//                               >
//                                 <option value="All Prices">All Prices</option>
//                                 <option value="Under ₹50k">Under ₹50,000</option>
//                                 <option value="₹50k - ₹1L">₹50,000 - ₹1,00,000</option>
//                                 <option value="Over ₹1L">Over ₹1,00,000</option>
//                               </select>
//                             </div>

//                             <div>
//                               <label className="text-xs font-semibold text-[var(--brand-maroon)]/70 uppercase tracking-wider mb-1 block">Design Style</label>
//                               <select
//                                 value={selectedStyle}
//                                 onChange={(e) => setSelectedStyle(e.target.value)}
//                                 className="w-full px-3 py-2 bg-[var(--brand-ivory)]/50 border border-[var(--brand-maroon)]/20 rounded-lg text-sm text-[var(--brand-maroon)] focus:outline-none focus:ring-2 focus:ring-[var(--brand-gold-1)]"
//                               >
//                                 <option value="All">All Styles</option>
//                                 <option value="Traditional">Traditional</option>
//                                 <option value="Modern">Modern</option>
//                                 <option value="Minimalist">Minimalist</option>
//                                 <option value="Casual">Casual</option>
//                                 <option value="Bridal">Bridal</option>
//                               </select>
//                             </div>

//                             <div>
//                               <label className="text-xs font-semibold text-[var(--brand-maroon)]/70 uppercase tracking-wider mb-1 block">Metal Color</label>
//                               <select
//                                 value={selectedMetalColor}
//                                 onChange={(e) => setSelectedMetalColor(e.target.value)}
//                                 className="w-full px-3 py-2 bg-[var(--brand-ivory)]/50 border border-[var(--brand-maroon)]/20 rounded-lg text-sm text-[var(--brand-maroon)] focus:outline-none focus:ring-2 focus:ring-[var(--brand-gold-1)]"
//                               >
//                                 <option value="All">All Colors</option>
//                                 <option value="Yellow Gold">Yellow Gold</option>
//                                 <option value="Rose Gold">Rose Gold</option>
//                                 <option value="White Gold">White Gold</option>
//                                 <option value="Platinum">Platinum</option>
//                               </select>
//                             </div>
//                           </div>
//                         </div>
//                       )}
//                     </div>
//                   </div>

//                 </div>
//               </div>

//               {/* ── Active Filters Banner ── */}
//               {(() => {
//                 const activeFilters: { label: string; onRemove: () => void }[] = [];

//                 if (selectedCategory !== "all")
//                   activeFilters.push({ label: `Category: ${selectedCategory.charAt(0).toUpperCase() + selectedCategory.slice(1)}`, onRemove: () => setSelectedCategory("all") });
//                 if (selectedMetals !== "All")
//                   activeFilters.push({ label: `Metal: ${selectedMetals}`, onRemove: () => setSelectedMetals("All") });
//                 if (selectedAgeGroup !== "All")
//                   activeFilters.push({ label: `Age: ${selectedAgeGroup}`, onRemove: () => setSelectedAgeGroup("All") });
//                 if (selectedGender !== "All")
//                   activeFilters.push({ label: `Gender: ${selectedGender}`, onRemove: () => setSelectedGender("All") });
//                 if (selectedWeight !== "All Weights")
//                   activeFilters.push({ label: `Weight: ${selectedWeight}`, onRemove: () => setSelectedWeight("All Weights") });
//                 if (selectedPrice !== "All Prices")
//                   activeFilters.push({ label: `Price: ${selectedPrice}`, onRemove: () => setSelectedPrice("All Prices") });
//                 if (selectedStyle !== "All")
//                   activeFilters.push({ label: `Style: ${selectedStyle}`, onRemove: () => setSelectedStyle("All") });
//                 if (selectedMetalColor !== "All")
//                   activeFilters.push({ label: `Color: ${selectedMetalColor}`, onRemove: () => setSelectedMetalColor("All") });
//                 if (debouncedSearchQuery)
//                   activeFilters.push({ label: `Search: "${debouncedSearchQuery}"`, onRemove: () => { setSearchQuery(""); setDebouncedSearchQuery(""); } });

//                 if (activeFilters.length === 0) return null;

//                 return (
//                   <div className="flex flex-wrap items-center gap-2 mt-3 mb-1 px-2 py-2.5 rounded-xl bg-[var(--brand-ivory)]/60 border border-[var(--brand-maroon)]/10">
//                     <span className="text-xs font-semibold text-[var(--brand-maroon)]/50 uppercase tracking-wider pl-1 shrink-0 basis-full sm:basis-auto">
//                       Active filters:
//                     </span>
//                     {activeFilters.map((f) => (
//                       <button
//                         key={f.label}
//                         onClick={f.onRemove}
//                         className="inline-flex items-center gap-1.5 pl-3 pr-2 py-1 rounded-full bg-[var(--brand-maroon)] text-[var(--brand-gold-1)] text-xs font-semibold hover:bg-[var(--brand-maroon)]/80 transition-all cursor-pointer group"
//                       >
//                         {f.label}
//                         <span className="w-4 h-4 rounded-full bg-white/20 group-hover:bg-white/30 flex items-center justify-center transition-colors">
//                           <X className="w-2.5 h-2.5 text-white" />
//                         </span>
//                       </button>
//                     ))}
//                     <button
//                       onClick={() => {
//                         setSelectedCategory("all");
//                         setSelectedMetals("All");
//                         setSelectedAgeGroup("All");
//                         setSelectedGender("All");
//                         setSelectedWeight("All Weights");
//                         setSelectedPrice("All Prices");
//                         setSelectedStyle("All");
//                         setSelectedMetalColor("All");
//                         setSearchQuery("");
//                         setDebouncedSearchQuery("");
//                       }}
//                       className="ml-auto text-xs font-semibold text-[var(--brand-maroon)]/50 hover:text-[var(--brand-maroon)] transition-colors cursor-pointer underline underline-offset-2 shrink-0"
//                     >
//                       Clear all
//                     </button>
//                   </div>
//                 );
//               })()}

//               <div className="grid grid-cols-2 sm:grid-cols-2 xl:grid-cols-3 gap-3 sm:gap-6 mt-4">
//                 {filteredProducts.map((product) => (
//                   <div
//                     key={product.id}
//                     className="bg-white rounded-xl sm:rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 group flex flex-col"
//                   >
//                     <div className="relative aspect-square overflow-hidden">
//                       <ImageWithFallback
//                         src={product?.image}
//                         alt={product.name}
//                         className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
//                       />
//                       <button className="absolute top-2 right-2 sm:top-4 sm:right-4 w-8 h-8 sm:w-10 sm:h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white transition-all group/heart cursor-pointer">
//                         <Heart
//                           className={`w-4 h-4 sm:w-5 sm:h-5 transition-all ${wishlist.has(product.id)
//                             ? "fill-red-500 text-red-500"
//                             : "text-[var(--brand-maroon)] group-hover/heart:fill-red-500 group-hover/heart:text-red-500"
//                             }`}
//                           onClick={(e) => {
//                             e.stopPropagation();
//                             requireAuth(
//                               () => handleToggleWishlist(product.id),
//                               "Sign in to add this item to your wishlist"
//                             );
//                           }}
//                         />
//                       </button>
//                       {product.popular && (
//                         <div className="absolute top-2 left-2 sm:top-4 sm:left-4 bg-[var(--brand-gold-1)] text-[var(--brand-maroon)] px-2 sm:px-3 py-1 sm:py-1.5 rounded-lg font-semibold text-[10px] sm:text-xs tracking-wider uppercase animate-blink flex items-center gap-1 sm:gap-1.5 shadow-md z-10">
//                           <Sparkles className="w-3 h-3 sm:w-3.5 sm:h-3.5 fill-[var(--brand-maroon)] text-[var(--brand-maroon)]" />
//                           Popular
//                         </div>
//                       )}
//                     </div>
//                     <div className="p-3 sm:p-5 flex flex-col flex-1">
//                       <h3 className="font-semibold text-sm sm:text-xl text-[var(--brand-maroon)] mb-1 sm:mb-2 group-hover:text-[var(--brand-gold-1)] transition-colors duration-300 line-clamp-2">
//                         {product.name}
//                       </h3>
//                       <div className="flex items-center justify-between mb-1 sm:mb-3 flex-1 gap-2">
//                         <span className="text-xs sm:text-sm text-[var(--brand-maroon)]/60 truncate">
//                           {product.metal}
//                         </span>
//                         <span className="text-xs sm:text-sm text-[var(--brand-maroon)]/60">
//                           {product.weight}
//                         </span>
//                       </div>
//                     </div>
//                   </div>
//                 ))}
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//       <div className="mb-8 sm:mb-10 text-center flex flex-col items-center justify-center px-4">
//         <p className="text-lg sm:text-2xl font-semibold text-[var(--brand-maroon)]">
//           ✨ Our Exclusive Gold Collection is Coming Soon
//         </p>
//         <p className="mt-2 text-xs sm:text-sm text-gray-500">
//           Crafted with timeless elegance. Stay tuned for our latest designs.
//         </p>
//       </div>
//       {/* View Product Details Modal */}
//       {viewproduct && selectedProduct && (
//         <div
//           className="fixed inset-0 z-50 flex items-center justify-center p-0 sm:p-4 bg-black/60 backdrop-blur-sm animate-fadeIn"
//           onClick={() => setViewProduct(false)}
//         >
//           <div
//             className="w-full h-full sm:h-auto max-w-4xl max-h-full sm:max-h-[90vh] bg-white sm:rounded-3xl shadow-2xl overflow-y-auto sm:overflow-hidden flex flex-col md:flex-row relative border-0 sm:border border-[var(--brand-gold-1)]/30"
//             onClick={(e) => e.stopPropagation()}
//           >
//             {/* Close Button */}
//             <button
//               onClick={() => setViewProduct(false)}
//               className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-white/90 backdrop-blur-md flex items-center justify-center text-[var(--brand-maroon)] hover:bg-[var(--brand-maroon)] hover:text-white transition-all shadow-md cursor-pointer"
//               aria-label="Close details"
//             >
//               <X className="w-5 h-5" />
//             </button>

//             {/* Left Section: Image Gallery & Thumbnails */}
//             <div className="w-full md:w-1/2 p-4 sm:p-6 bg-[#fcf9f2] flex flex-col justify-between border-b md:border-b-0 md:border-r border-[var(--brand-maroon)]/10 shrink-0">
//               {/* Main Product Image Container */}
//               <div className="relative aspect-square w-full rounded-2xl overflow-hidden shadow-md bg-white mb-4 border border-[var(--brand-maroon)]/10 group">
//                 <ImageWithFallback
//                   src={(selectedProduct.images && selectedProduct.images[activeImageIndex]) || selectedProduct.image}
//                   alt={selectedProduct.name}
//                   className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
//                 />

//                 {selectedProduct.popular && (
//                   <div className="absolute top-4 left-4 bg-[var(--brand-gold-1)] text-[var(--brand-maroon)] px-3 py-1 rounded-lg font-semibold text-xs tracking-wider uppercase flex items-center gap-1 shadow-md">
//                     <Sparkles className="w-3.5 h-3.5 fill-[var(--brand-maroon)] text-[var(--brand-maroon)]" />
//                     Popular Choice
//                   </div>
//                 )}
//               </div>

//               {/* Image Thumbnails Strip */}
//               {selectedProduct.images && selectedProduct.images.length > 1 && (
//                 <div className="flex items-center gap-3 overflow-x-auto p-1 scrollbar-hide">
//                   {selectedProduct.images.map((imgUrl: string, idx: number) => (
//                     <button
//                       key={idx}
//                       onClick={() => setActiveImageIndex(idx)}
//                       className={`relative w-16 h-16 rounded-xl overflow-hidden border-2 transition-all cursor-pointer flex-shrink-0 ${activeImageIndex === idx
//                         ? "border-[var(--brand-gold-1)] ring-2 ring-[var(--brand-gold-1)]/40 scale-105 shadow-md"
//                         : "border-transparent opacity-70 hover:opacity-100"
//                         }`}
//                     >
//                       <ImageWithFallback
//                         src={imgUrl}
//                         alt={`${selectedProduct.name} view ${idx + 1}`}
//                         className="w-full h-full object-cover"
//                       />
//                     </button>
//                   ))}
//                 </div>
//               )}
//             </div>

//             {/* Right Section: Details & Specifications */}
//             <div className="w-full md:w-1/2 p-4 sm:p-6 md:p-8 flex flex-col justify-between overflow-y-auto">
//               <div>
//                 {/* Header Category & SKU */}
//                 <div className="flex items-center justify-between mb-2 pr-10 sm:pr-0">
//                   <span className="text-xs font-semibold text-[var(--brand-gold-1)] uppercase tracking-widest bg-[var(--brand-gold-1)]/10 px-3 py-1 rounded-full border border-[var(--brand-gold-1)]/30">
//                     {selectedProduct.category}
//                   </span>
//                   <span className="text-xs text-[var(--brand-maroon)]/60 font-mono">
//                     SKU: {selectedProduct.sku || `PJ-00${selectedProduct.id}`}
//                   </span>
//                 </div>

//                 {/* Title */}
//                 <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-[var(--brand-maroon)] mb-2">
//                   {selectedProduct.name}
//                 </h2>

//                 {/* Specs Grid */}
//                 <div className="grid grid-cols-2 gap-3 mb-6 bg-[var(--brand-ivory)]/40 p-4 rounded-2xl border border-[var(--brand-maroon)]/10 text-sm">
//                   <div>
//                     <span className="text-xs text-[var(--brand-maroon)]/60 block">Metal & Purity</span>
//                     <span className="font-semibold text-[var(--brand-maroon)]">{selectedProduct.metal}</span>
//                   </div>
//                   <div>
//                     <span className="text-xs text-[var(--brand-maroon)]/60 block">Gross Weight</span>
//                     <span className="font-semibold text-[var(--brand-maroon)]">{selectedProduct.weight}</span>
//                   </div>
//                   <div>
//                     <span className="text-xs text-[var(--brand-maroon)]/60 block">Design Style</span>
//                     <span className="font-semibold text-[var(--brand-maroon)]">{selectedProduct.style || "Traditional"}</span>
//                   </div>
//                   <div>
//                     <span className="text-xs text-[var(--brand-maroon)]/60 block">Metal Color</span>
//                     <span className="font-semibold text-[var(--brand-maroon)]">{selectedProduct.metalColor || "Yellow Gold"}</span>
//                   </div>
//                   {selectedProduct.purity && (
//                     <div className="col-span-2 border-t border-[var(--brand-maroon)]/10 pt-2 mt-1">
//                       <span className="text-xs text-[var(--brand-maroon)]/60 block">Certification</span>
//                       <span className="font-semibold text-[var(--brand-maroon)] flex items-center gap-1">
//                         <ShieldCheck className="w-4 h-4 text-emerald-600 inline shrink-0" /> {selectedProduct.purity}
//                       </span>
//                     </div>
//                   )}
//                 </div>

//                 {/* Description */}
//                 {selectedProduct.description && (
//                   <div className="mb-6">
//                     <h4 className="text-xs font-bold text-[var(--brand-maroon)] uppercase tracking-wider mb-1">
//                       Product Overview
//                     </h4>
//                     <p className="text-sm text-[var(--brand-maroon)]/70 leading-relaxed">
//                       {selectedProduct.description}
//                     </p>
//                   </div>
//                 )}

//                 {/* Trust Highlights */}
//                 <div className="grid grid-cols-3 gap-2 py-3 border-y border-[var(--brand-maroon)]/10 mb-6 text-center text-[10px] sm:text-xs text-[var(--brand-maroon)]">
//                   <div className="flex flex-col items-center gap-1">
//                     <ShieldCheck className="w-5 h-5 text-[var(--brand-gold-1)]" />
//                     <span>100% BIS Hallmarked</span>
//                   </div>
//                   <div className="flex flex-col items-center gap-1">
//                     <Truck className="w-5 h-5 text-[var(--brand-gold-1)]" />
//                     <span>Insured Express Delivery</span>
//                   </div>
//                   <div className="flex flex-col items-center gap-1">
//                     <Award className="w-5 h-5 text-[var(--brand-gold-1)]" />
//                     <span>Lifetime Buyback</span>
//                   </div>
//                 </div>
//               </div>

//               {/* Action Buttons */}
//               {/* Enquiry Form - Slide-in Panel */}
//               {showEnquiry ? (
//                 <div className="border border-[var(--brand-gold-1)]/30 rounded-2xl p-4 sm:p-5 bg-[var(--brand-ivory)]/40 mt-2">
//                   {enquirySuccess ? (
//                     <div className="flex flex-col items-center justify-center gap-3 py-4 text-center">
//                       <div className="w-14 h-14 rounded-full bg-emerald-100 flex items-center justify-center">
//                         <Check className="w-7 h-7 text-emerald-600" />
//                       </div>
//                       <p className="font-semibold text-[var(--brand-maroon)] text-lg">Enquiry Submitted!</p>
//                       <p className="text-sm text-[var(--brand-maroon)]/60">Our team will reach out to you shortly regarding <span className="font-medium text-[var(--brand-maroon)]">{selectedProduct.name}</span>.</p>
//                     </div>
//                   ) : (
//                     <>
//                       <div className="flex items-center justify-between mb-4">
//                         <h4 className="font-bold text-[var(--brand-maroon)] text-sm uppercase tracking-wider">Send Enquiry</h4>
//                         <button onClick={() => { setShowEnquiry(false); setEnquiryError(""); }} className="text-[var(--brand-maroon)]/50 hover:text-[var(--brand-maroon)] transition-colors cursor-pointer">
//                           <X className="w-4 h-4" />
//                         </button>
//                       </div>

//                       <div className="space-y-3">
//                         <div>
//                           <label className="text-xs font-semibold text-[var(--brand-maroon)]/70 block mb-1">Full Name *</label>
//                           <input
//                             type="text"
//                             value={enquiryName}
//                             onChange={(e) => setEnquiryName(e.target.value)}
//                             placeholder="e.g. Ramesh Kumar"
//                             className="w-full px-4 py-2.5 rounded-xl border border-[var(--brand-maroon)]/20 bg-white text-sm text-[var(--brand-maroon)] placeholder-[var(--brand-maroon)]/40 focus:outline-none focus:ring-2 focus:ring-[var(--brand-gold-1)] transition-all"
//                           />
//                         </div>
//                         <div>
//                           <label className="text-xs font-semibold text-[var(--brand-maroon)]/70 block mb-1">Phone Number *</label>
//                           <div className="relative">
//                             <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-[var(--brand-maroon)]/60 font-medium">+91</span>
//                             <input
//                               type="tel"
//                               value={enquiryPhone}
//                               onChange={(e) => setEnquiryPhone(e.target.value.replace(/\D/g, "").slice(0, 10))}
//                               placeholder="9876543210"
//                               className="w-full pl-12 pr-4 py-2.5 rounded-xl border border-[var(--brand-maroon)]/20 bg-white text-sm text-[var(--brand-maroon)] placeholder-[var(--brand-maroon)]/40 focus:outline-none focus:ring-2 focus:ring-[var(--brand-gold-1)] transition-all"
//                             />
//                           </div>
//                         </div>

//                         {enquiryError && (
//                           <p className="text-xs text-red-500 font-medium">{enquiryError}</p>
//                         )}

//                         <p className="text-xs text-[var(--brand-maroon)]/50">
//                           Enquiry for: <span className="font-semibold text-[var(--brand-maroon)]">{selectedProduct.name}</span> ({selectedProduct.sku})
//                         </p>

//                         <button
//                           onClick={handleSubmitEnquiry}
//                           disabled={enquirySubmitting}
//                           className="w-full py-3 rounded-xl bg-[var(--brand-maroon)] text-white font-semibold text-sm flex items-center justify-center gap-2 hover:bg-[var(--brand-maroon)]/90 transition-all disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer shadow-md"
//                         >
//                           {enquirySubmitting ? (
//                             <span className="animate-pulse">Submitting...</span>
//                           ) : (
//                             <><Phone className="w-4 h-4 text-[var(--brand-gold-1)]" /> Submit Enquiry</>
//                           )}
//                         </button>
//                       </div>
//                     </>
//                   )}
//                 </div>
//               ) : (
//                 <div className="flex flex-col sm:flex-row items-center gap-3">
//                   <button
//                     onClick={(e) => {
//                       e.stopPropagation();
//                       requireAuth(
//                         () => handleToggleWishlist(selectedProduct.id),
//                         "Sign in to add this item to your wishlist"
//                       );
//                     }}
//                     className={`w-full sm:flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-xl border font-semibold text-sm transition-all cursor-pointer ${wishlist.has(selectedProduct.id)
//                       ? "bg-red-50 border-red-200 text-red-600 hover:bg-red-100"
//                       : "border-[var(--brand-maroon)]/20 text-[var(--brand-maroon)] hover:bg-[var(--brand-maroon)]/5"
//                       }`}
//                   >
//                     <Heart className={`w-4 h-4 ${wishlist.has(selectedProduct.id) ? "fill-red-500 text-red-500" : ""}`} />
//                     {wishlist.has(selectedProduct.id) ? "In Wishlist" : "Add to Wishlist"}
//                   </button>

//                   <button
//                     onClick={() => {
//                       requireAuth(
//                         () => { setShowEnquiry(true); setEnquiryError(""); },
//                         "Sign in to send an enquiry for this product"
//                       );
//                     }}
//                     className="w-full sm:flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[var(--brand-maroon)] text-white font-semibold text-sm hover:bg-[var(--brand-maroon)]/90 transition-all shadow-md cursor-pointer"
//                   >
//                     <Phone className="w-4 h-4 text-[var(--brand-gold-1)]" />
//                     Inquire Now
//                   </button>
//                 </div>
//               )}
//             </div>
//           </div>
//         </div>
//       )}    </div>
//   );
// }


"use client";

import { useState, useMemo, useEffect } from "react";
import { Heart, Filter, SlidersHorizontal, Search, Sparkles, X, ShieldCheck, Award, Truck, Check, Phone } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { m } from "framer-motion";
import { useAuth } from "@/providers/AuthProvider";
import { wishlistService } from "@/services/wishlistService";

export default function Catalogue() {
  const { requireAuth } = useAuth();
  const [showFilters, setShowFilters] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [debouncedSearchQuery, setDebouncedSearchQuery] = useState("");
  const [selectedMetals, setSelectedMetals] = useState<string>("All");
  const [selectedWeight, setSelectedWeight] = useState("All Weights");
  const [selectedPrice, setSelectedPrice] = useState("All Prices");
  const [selectedStyle, setSelectedStyle] = useState("All");
  const [selectedMetalColor, setSelectedMetalColor] = useState("All");
  const [selectedAgeGroup, setSelectedAgeGroup] = useState("All");
  const [selectedGender, setSelectedGender] = useState("All");
  // Wishlist state (set of product IDs)
  const [wishlist, setWishlist] = useState<Set<number>>(new Set());

  const [viewproduct, setViewProduct] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<any>(null);
  const [activeImageIndex, setActiveImageIndex] = useState<number>(0);

  // Enquiry form state
  const [showEnquiry, setShowEnquiry] = useState(false);
  const [enquiryName, setEnquiryName] = useState("");
  const [enquiryPhone, setEnquiryPhone] = useState("");
  const [enquirySubmitting, setEnquirySubmitting] = useState(false);
  const [enquirySuccess, setEnquirySuccess] = useState(false);
  const [enquiryError, setEnquiryError] = useState("");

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
        console.error('Failed to fetch wishlist', err);
      }
    };
    fetchWishlist();
  }, []);

  const handleToggleWishlist = async (productId: number) => {
    // Find the complete product object
    const product = products.find((p) => p.id === productId);

    if (!product) {
      console.error("Product not found");
      return;
    }

    // Optimistic update
    setWishlist(prev => {
      const newSet = new Set(prev);

      if (newSet.has(productId)) {
        newSet.delete(productId);
      } else {
        newSet.add(productId);
      }

      return newSet;
    });

    try {
      const data = await wishlistService.toggleWishlist(
        productId,
        product
      );

      if (!data.success) {
        setWishlist(prev => {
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
      setWishlist(prev => {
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

  const categories = [
    "All",
    "Rings",
    "Necklaces",
    "Earrings",
    "Bangles"
  ];
  const metalTypes = [
    "All",
    "Gold 22K",
    "Gold 24K",
    "Gold 18K",
    "Silver",
    "Diamond",
  ];

  const ageGroups = ["All", "Kids", "Teen", "Adult", "Senior"];
  const genders = ["All", "Men", "Women", "Uni"];

  const products = [
    // =========================
    // Necklaces
    // =========================
    {
      id: 1,
      name: "Traditional Gold Necklace",
      price: "~1,25,000",
      weight: "",
      metal: "Gold 22K",
      style: "Traditional",
      metalColor: "Yellow Gold",
      ageGroup: "Adult",
      gender: "Women",
      image: "/images/necklace_home.jpeg",
      category: "Necklaces",
      popular: true,
      wishlisted: true,
      sku: "PJ-NCK-204",
      purity: "22K 916 BIS Hallmarked",
      makingCharges: "14%",
      description:
        "A heritage temple design gold necklace featuring detailed peacock carving and ruby stone accents, handcrafted by master artisans.",
    },
    {
      id: 7,
      name: "Necklace",
      price: "~78,000",
      weight: "",
      metal: "Gold 22k",
      style: "Minimalist",
      metalColor: "Gold",
      ageGroup: "Adult",
      gender: "Unisex",
      image: "/images/necklace_4.jpeg",
      category: "Necklaces",
      popular: false,
      wishlisted: false,
      sku: "PJ-PLT-601",
      purity: "Pt 950 Platinum & VVS Diamond",
      makingCharges: "15%",
      description:
        "Pure Pt 950 platinum band featuring a certified VVS solitaire diamond, offering understated luxury and durability.",
    },
    {
      id: 8,
      name: "Necklace",
      price: "~78,000",
      weight: "",
      metal: "Gold 22k",
      style: "Minimalist",
      metalColor: "Gold",
      ageGroup: "Adult",
      gender: "Unisex",
      image: "/images/necklace_5.jpeg",
      category: "Necklaces",
      popular: false,
      wishlisted: false,
      sku: "PJ-PLT-601",
      purity: "Pt 950 Platinum & VVS Diamond",
      makingCharges: "15%",
      description:
        "Pure Pt 950 platinum band featuring a certified VVS solitaire diamond, offering understated luxury and durability.",
    },
    {
      id: 9,
      name: "Necklace",
      price: "~78,000",
      weight: "",
      metal: "Gold 22k",
      style: "Minimalist",
      metalColor: "Gold",
      ageGroup: "Adult",
      gender: "Unisex",
      image: "/images/necklace_6.jpeg",
      category: "Necklaces",
      popular: false,
      wishlisted: false,
      sku: "PJ-PLT-601",
      purity: "Pt 950 Platinum & VVS Diamond",
      makingCharges: "15%",
      description:
        "Pure Pt 950 platinum band featuring a certified VVS solitaire diamond, offering understated luxury and durability.",
    },
    {
      id: 10,
      name: "Necklace",
      price: "~78,000",
      weight: "",
      metal: "Gold 22k",
      style: "Minimalist",
      metalColor: "Gold",
      ageGroup: "Adult",
      gender: "Unisex",
      image: "/images/necklace_7.jpeg",
      category: "Necklaces",
      popular: false,
      wishlisted: false,
      sku: "PJ-PLT-601",
      purity: "Pt 950 Platinum & VVS Diamond",
      makingCharges: "15%",
      description:
        "Pure Pt 950 platinum band featuring a certified VVS solitaire diamond, offering understated luxury and durability.",
    },

    // =========================
    // Earrings
    // =========================
    {
      id: 2,
      name: "Pearl Drop Earrings",
      price: "~28,000",
      weight: "",
      metal: "Gold 22K",
      style: "Casual",
      metalColor: "Yellow Gold",
      ageGroup: "Teen",
      gender: "Women",
      image: "/images/earrings_2.png",
      category: "Earrings",
      popular: false,
      wishlisted: false,
      sku: "PJ-ERG-302",
      purity: "22K BIS Hallmarked",
      makingCharges: "10%",
      description:
        "Graceful natural freshwater pearl drop earrings set in 22K yellow gold. Lightweight and ideal for both festive and everyday sophistication.",
    },
    {
      id: 6,
      name: "Earring",
      price: "~78,000",
      weight: "",
      metal: "Gold 22k",
      style: "Minimalist",
      metalColor: "Gold",
      ageGroup: "Adult",
      gender: "Unisex",
      image: "/images/earring_4.jpeg",
      category: "Earrings",
      popular: false,
      wishlisted: false,
      sku: "PJ-PLT-601",
      purity: "Pt 950 Platinum & VVS Diamond",
      makingCharges: "15%",
      description:
        "Pure Pt 950 platinum band featuring a certified VVS solitaire diamond, offering understated luxury and durability.",
    },

    {
      id: 11,
      name: "Earring",
      price: "~78,000",
      weight: "",
      metal: "Gold 22k",
      style: "Minimalist",
      metalColor: "Gold",
      ageGroup: "Adult",
      gender: "Unisex",
      image: "/images/earring_3.jpeg",
      category: "Earrings",
      popular: false,
      wishlisted: false,
      sku: "PJ-PLT-601",
      purity: "Pt 950 Platinum & VVS Diamond",
      makingCharges: "15%",
      description:
        "Pure Pt 950 platinum band featuring a certified VVS solitaire diamond, offering understated luxury and durability.",
    },

    // =========================
    // Rings
    // =========================
    {
      id: 4,
      name: "Designer Gold Bangles",
      price: "~95,000",
      weight: "",
      metal: "Gold 22K",
      style: "Modern",
      metalColor: "Yellow Gold",
      ageGroup: "Adult",
      gender: "Women",
      image: "/images/bangles_home.jpeg",
      category: "Bangles",
      popular: false,
      wishlisted: true,
      sku: "PJ-BNG-505",
      purity: "22K 916 BIS Hallmarked",
      makingCharges: "11%",
      description:
        "Set of 2 designer gold bangles featuring precision geometric laser etching and a secure hinged lock.",
    },
    {
      id: 0,
      name: "Elegant Diamond Ring",
      price: "~45,000",
      weight: "",
      metal: "Diamond",
      style: "Minimalist",
      metalColor: "Yellow Gold",
      ageGroup: "Adult",
      gender: "Women",
      image:
        "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=600&h=600&fit=crop",
      category: "Rings",
      popular: true,
      wishlisted: false,
      sku: "PJ-RNG-101",
      purity: "22K (916) BIS Hallmarked",
      makingCharges: "12%",
      description:
        "Exquisitely handcrafted 22K gold ring set with a brilliant solitaire diamond. Designed for timeless elegance and comfortable daily wear.",
    },

    // =========================
    // Bangles
    // =========================

    // =========================
    // Bridal
    // =========================
  ];
  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesCategory =
        selectedCategory === "all" ||
        product.category.toLowerCase() === selectedCategory;

      const matchesSearch = product.name
        .toLowerCase()
        .includes(debouncedSearchQuery.toLowerCase());

      const matchesMetal =
        selectedMetals === 'All' || selectedMetals.includes(product.metal);

      let matchesWeight = true;
      if (selectedWeight !== "All Weights") {
        const weightVal = parseFloat(product.weight);
        if (selectedWeight === "0-5g") matchesWeight = weightVal >= 0 && weightVal <= 5;
        else if (selectedWeight === "5-10g") matchesWeight = weightVal > 5 && weightVal <= 10;
        else if (selectedWeight === "10-20g") matchesWeight = weightVal > 10 && weightVal <= 20;
        else if (selectedWeight === "20g+") matchesWeight = weightVal > 20;
      }

      const matchesStyle = selectedStyle === "All" || product.style === selectedStyle;
      const matchesMetalColor = selectedMetalColor === "All" || product.metalColor === selectedMetalColor;

      let matchesPrice = true;
      if (selectedPrice !== "All Prices") {
        const priceVal = parseFloat(product.price.replace(/[^0-9]/g, ''));
        if (selectedPrice === "Under ₹50k") matchesPrice = priceVal < 50000;
        else if (selectedPrice === "₹50k - ₹1L") matchesPrice = priceVal >= 50000 && priceVal <= 100000;
        else if (selectedPrice === "Over ₹1L") matchesPrice = priceVal > 100000;
      }

      const matchesAgeGroup = selectedAgeGroup === "All" || product.ageGroup === selectedAgeGroup;
      const matchesGender = selectedGender === "All" || product.gender === selectedGender;

      return matchesCategory && matchesSearch && matchesMetal && matchesWeight && matchesStyle && matchesMetalColor && matchesPrice && matchesAgeGroup && matchesGender;
    });
  }, [selectedCategory, debouncedSearchQuery, selectedMetals, selectedWeight, selectedPrice, selectedStyle, selectedMetalColor, selectedAgeGroup, selectedGender]);

  return (
    <div className="min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        {/* Header */}
        <div className="mb-6 sm:mb-8">
          <h1 className="font-bold text-3xl sm:text-4xl lg:text-5xl text-[var(--brand-maroon)] mb-2 sm:mb-3">
            Our Collections
          </h1>
          <p className="text-sm sm:text-lg text-[var(--brand-maroon)]/70">
            Explore our exquisite range of handcrafted jewellery
          </p>
        </div>

        {/* Filter Bar */}

        <div>
          <div className="bg-white rounded-2xl p-3 sm:p-4 shadow-md mb-6 sm:mb-8 flex flex-wrap items-center gap-3 sm:gap-4 z-20">
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="lg:hidden flex items-center justify-center space-x-2 px-4 py-2 bg-[var(--brand-maroon)] text-white rounded-xl hover:bg-[var(--brand-maroon)]/90 transition-colors shrink-0 cursor-pointer"
            >
              <SlidersHorizontal className="w-4 h-4" />
              <span className="font-semibold text-sm">Filters</span>
            </button>

            <div className="flex-1 min-w-[140px] order-3 lg:order-none basis-full sm:basis-auto sm:max-w-md">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[var(--brand-maroon)]/40" />
                <input
                  type="text"
                  placeholder="Search products..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 bg-[var(--brand-ivory)]/50 border border-[var(--brand-maroon)]/20 rounded-xl text-[var(--brand-maroon)] focus:outline-none focus:ring-2 focus:ring-[var(--brand-gold-1)] placeholder-[var(--brand-maroon)]/50"
                />
              </div>
            </div>

            <div className="text-sm sm:text-base text-[var(--brand-maroon)]/70 ml-auto lg:ml-0 shrink-0">
              Showing{" "}
              <span className="font-semibold text-[var(--brand-maroon)]">
                {filteredProducts.length}
              </span>{" "}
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
                  bg-white p-5 sm:p-6 shadow-lg lg:rounded-2xl
                `}
              >
                <div className="flex items-center justify-between mb-4 lg:hidden">
                  <h3 className="font-semibold text-lg text-[var(--brand-maroon)]">
                    Filters
                  </h3>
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
                  <h3 className="font-semibold text-lg sm:text-xl text-[var(--brand-maroon)] mb-3 sm:mb-4">
                    Category
                  </h3>
                  <div className="space-y-2">
                    {metalTypes.map((metal) => (
                      <label
                        key={metal}
                        className="flex items-center space-x-3 cursor-pointer group"
                      >
                        <input
                          type="radio"
                          checked={selectedMetals.includes(metal)}
                          onChange={(e) => {

                            setSelectedMetals(metal);

                          }}
                          className="w-4 h-4 text-[var(--brand-maroon)] rounded focus:ring-[var(--brand-gold-1)]"
                        />
                        <span className="text-sm sm:text-base text-[var(--brand-maroon)]/70 group-hover:text-[var(--brand-maroon)] transition-colors">
                          {metal}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Price Range */}
                {/* <div className="mb-6 sm:mb-8">
                  <h3 className="font-semibold text-lg sm:text-xl text-[var(--brand-maroon)] mb-3 sm:mb-4">
                    Price Range
                  </h3>
                  <select
                    value={selectedPrice}
                    onChange={(e) => setSelectedPrice(e.target.value)}
                    className="w-full px-4 py-2 bg-[var(--brand-ivory)]/50 border border-[var(--brand-maroon)]/20 rounded-xl text-[var(--brand-maroon)] focus:outline-none focus:ring-2 focus:ring-[var(--brand-gold-1)]"
                  >
                    <option value="All Prices">All Prices</option>
                    <option value="Under ₹50k">Under ₹50,000</option>
                    <option value="₹50k - ₹1L">₹50,000 - ₹1,00,000</option>
                    <option value="Over ₹1L">Over ₹1,00,000</option>
                  </select>
                </div> */}

                {/* Design Style */}
                {/* <div className="mb-6 sm:mb-8">
                  <h3 className="font-semibold text-lg sm:text-xl text-[var(--brand-maroon)] mb-3 sm:mb-4">
                    Design Style
                  </h3>
                  <select
                    value={selectedStyle}
                    onChange={(e) => setSelectedStyle(e.target.value)}
                    className="w-full px-4 py-2 bg-[var(--brand-ivory)]/50 border border-[var(--brand-maroon)]/20 rounded-xl text-[var(--brand-maroon)] focus:outline-none focus:ring-2 focus:ring-[var(--brand-gold-1)]"
                  >
                    <option value="All">All Styles</option>
                    <option value="Traditional">Traditional</option>
                    <option value="Modern">Modern</option>
                    <option value="Minimalist">Minimalist</option>
                    <option value="Casual">Casual</option>
                    <option value="Bridal">Bridal</option>
                  </select>
                </div> */}

                {/* Metal Color */}
                {/* <div className="mb-6 sm:mb-8">
                  <h3 className="font-semibold text-lg sm:text-xl text-[var(--brand-maroon)] mb-3 sm:mb-4">
                    Metal Color
                  </h3>
                  <select
                    value={selectedMetalColor}
                    onChange={(e) => setSelectedMetalColor(e.target.value)}
                    className="w-full px-4 py-2 bg-[var(--brand-ivory)]/50 border border-[var(--brand-maroon)]/20 rounded-xl text-[var(--brand-maroon)] focus:outline-none focus:ring-2 focus:ring-[var(--brand-gold-1)]"
                  >
                    <option value="All">All Colors</option>
                    <option value="Yellow Gold">Yellow Gold</option>
                    <option value="Rose Gold">Rose Gold</option>
                    <option value="White Gold">White Gold</option>
                    <option value="Platinum">Platinum</option>
                  </select>
                </div> */}

                {/* Age Group */}
                {/* <div className="mb-6 sm:mb-8">
                  <h3 className="font-semibold text-lg sm:text-xl text-[var(--brand-maroon)] mb-3 sm:mb-4">
                    Age Group
                  </h3>
                  <select
                    value={selectedAgeGroup}
                    onChange={(e) => setSelectedAgeGroup(e.target.value)}
                    className="w-full px-4 py-2 bg-[var(--brand-ivory)]/50 border border-[var(--brand-maroon)]/20 rounded-xl text-[var(--brand-maroon)] focus:outline-none focus:ring-2 focus:ring-[var(--brand-gold-1)]"
                  >
                    {ageGroups.map((age) => (
                      <option key={age} value={age}>{age}</option>
                    ))}
                  </select>
                </div> */}

                {/* Gender */}
                {/* <div className="mb-6 sm:mb-8">
                  <h3 className="font-semibold text-lg sm:text-xl text-[var(--brand-maroon)] mb-3 sm:mb-4">
                    Gender
                  </h3>
                  <select
                    value={selectedGender}
                    onChange={(e) => setSelectedGender(e.target.value)}
                    className="w-full px-4 py-2 bg-[var(--brand-ivory)]/50 border border-[var(--brand-maroon)]/20 rounded-xl text-[var(--brand-maroon)] focus:outline-none focus:ring-2 focus:ring-[var(--brand-gold-1)]"
                  >
                    {genders.map((g) => (
                      <option key={g} value={g}>{g}</option>
                    ))}
                  </select>
                </div> */}

                {/* Weight Range */}
                <div>
                  <h3 className="font-semibold text-lg sm:text-xl text-[var(--brand-maroon)] mb-3 sm:mb-4">
                    Weight
                  </h3>
                  <select
                    value={selectedWeight}
                    onChange={(e) => setSelectedWeight(e.target.value)}
                    className="w-full px-4 py-2 bg-[var(--brand-ivory)]/50 border border-[var(--brand-maroon)]/20 rounded-xl text-[var(--brand-maroon)] focus:outline-none focus:ring-2 focus:ring-[var(--brand-gold-1)]"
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
                  className="lg:hidden w-full mt-6 py-3 rounded-xl bg-[var(--brand-maroon)] text-white font-semibold text-sm cursor-pointer sticky bottom-0"
                >
                  Apply Filters
                </button>
              </div>
            </div>

            {/* Product Grid */}
            <div className="lg:col-span-3">



              {/* product grid filter bar */}
              <div className="rounded-full z-30 bg-white">
                <div className="px-1 py-1">

                  <div className="flex justify-between items-start gap-2">
                    <div className="flex gap-1 overflow-x-auto scrollbar-hide p-2 -mx-1">
                      {categories.map((category) => (
                        <button
                          key={category}
                          onClick={() => setSelectedCategory(category.toLocaleLowerCase())}
                          className={`
                                 whitespace-nowrap
                                 rounded-full
                                 px-4 sm:px-6
                                 py-2
                                 sm:py-2.5
                                 text-xs sm:text-sm
                                 font-medium
                                 transition-all
                                 duration-300
                                  border
                                  cursor-pointer

                         ${selectedCategory === category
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
              </div>

              {/* ── Active Filters Banner ── */}
              {(() => {
                const activeFilters: { label: string; onRemove: () => void }[] = [];

                if (selectedCategory !== "all")
                  activeFilters.push({ label: `Category: ${selectedCategory.charAt(0).toUpperCase() + selectedCategory.slice(1)}`, onRemove: () => setSelectedCategory("all") });
                if (selectedMetals !== "All")
                  activeFilters.push({ label: `Metal: ${selectedMetals}`, onRemove: () => setSelectedMetals("All") });
                if (selectedAgeGroup !== "All")
                  activeFilters.push({ label: `Age: ${selectedAgeGroup}`, onRemove: () => setSelectedAgeGroup("All") });
                if (selectedGender !== "All")
                  activeFilters.push({ label: `Gender: ${selectedGender}`, onRemove: () => setSelectedGender("All") });
                if (selectedWeight !== "All Weights")
                  activeFilters.push({ label: `Weight: ${selectedWeight}`, onRemove: () => setSelectedWeight("All Weights") });
                if (selectedPrice !== "All Prices")
                  activeFilters.push({ label: `Price: ${selectedPrice}`, onRemove: () => setSelectedPrice("All Prices") });
                if (selectedStyle !== "All")
                  activeFilters.push({ label: `Style: ${selectedStyle}`, onRemove: () => setSelectedStyle("All") });
                if (selectedMetalColor !== "All")
                  activeFilters.push({ label: `Color: ${selectedMetalColor}`, onRemove: () => setSelectedMetalColor("All") });
                if (debouncedSearchQuery)
                  activeFilters.push({ label: `Search: "${debouncedSearchQuery}"`, onRemove: () => { setSearchQuery(""); setDebouncedSearchQuery(""); } });

                if (activeFilters.length === 0) return null;

                return (
                  <div className="flex flex-wrap items-center gap-2 mt-3 mb-1 px-2 py-2.5 rounded-xl bg-[var(--brand-ivory)]/60 border border-[var(--brand-maroon)]/10">
                    <span className="text-xs font-semibold text-[var(--brand-maroon)]/50 uppercase tracking-wider pl-1 shrink-0 basis-full sm:basis-auto">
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
                      onClick={() => {
                        setSelectedCategory("all");
                        setSelectedMetals("All");
                        setSelectedAgeGroup("All");
                        setSelectedGender("All");
                        setSelectedWeight("All Weights");
                        setSelectedPrice("All Prices");
                        setSelectedStyle("All");
                        setSelectedMetalColor("All");
                        setSearchQuery("");
                        setDebouncedSearchQuery("");
                      }}
                      className="ml-auto text-xs font-semibold text-[var(--brand-maroon)]/50 hover:text-[var(--brand-maroon)] transition-colors cursor-pointer underline underline-offset-2 shrink-0"
                    >
                      Clear all
                    </button>
                  </div>
                );
              })()}

              <div className="grid grid-cols-2 sm:grid-cols-2 xl:grid-cols-3 gap-3 sm:gap-6 mt-4">
                {filteredProducts.map((product) => (
                  <div
                    key={product.id}
                    className="bg-white rounded-xl sm:rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 group flex flex-col"
                  >
                    <div className="relative aspect-square overflow-hidden">
                      <ImageWithFallback
                        src={product?.image}
                        alt={product.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      <button className="absolute top-2 right-2 sm:top-4 sm:right-4 w-8 h-8 sm:w-10 sm:h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white transition-all group/heart cursor-pointer">
                        <Heart
                          className={`w-4 h-4 sm:w-5 sm:h-5 transition-all ${wishlist.has(product.id)
                            ? "fill-red-500 text-red-500"
                            : "text-[var(--brand-maroon)] group-hover/heart:fill-red-500 group-hover/heart:text-red-500"
                            }`}
                          onClick={(e) => {
                            e.stopPropagation();
                            requireAuth(
                              () => handleToggleWishlist(product.id),
                              "Sign in to add this item to your wishlist"
                            );
                          }}
                        />
                      </button>
                      {product.popular && (
                        <div className="absolute top-2 left-2 sm:top-4 sm:left-4 bg-[var(--brand-gold-1)] text-[var(--brand-maroon)] px-2 sm:px-3 py-1 sm:py-1.5 rounded-lg font-semibold text-[10px] sm:text-xs tracking-wider uppercase animate-blink flex items-center gap-1 sm:gap-1.5 shadow-md z-10">
                          <Sparkles className="w-3 h-3 sm:w-3.5 sm:h-3.5 fill-[var(--brand-maroon)] text-[var(--brand-maroon)]" />
                          Popular
                        </div>
                      )}
                    </div>
                    <div className="p-3 sm:p-5 flex flex-col flex-1">
                      <h3 className="font-semibold text-sm sm:text-xl text-[var(--brand-maroon)] mb-1 sm:mb-2 group-hover:text-[var(--brand-gold-1)] transition-colors duration-300 line-clamp-2">
                        {product.name}
                      </h3>
                      <div className="flex items-center justify-between mb-1 sm:mb-3 flex-1 gap-2">
                        <span className="text-xs sm:text-sm text-[var(--brand-maroon)]/60 truncate">
                          {product.metal}
                        </span>
                        <span className="text-xs sm:text-sm text-[var(--brand-maroon)]/60">
                          {product.weight}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="mb-8 sm:mb-10 text-center flex flex-col items-center justify-center px-4">
        <p className="text-lg sm:text-2xl font-semibold text-[var(--brand-maroon)]">
          ✨ Our Exclusive Gold Collection is Coming Soon
        </p>
        <p className="mt-2 text-xs sm:text-sm text-gray-500">
          Crafted with timeless elegance. Stay tuned for our latest designs.
        </p>
      </div>
      {/* View Product Details Modal */}
      {viewproduct && selectedProduct && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-0 sm:p-4 bg-black/60 backdrop-blur-sm animate-fadeIn"
          onClick={() => setViewProduct(false)}
        >
          <div
            className="w-full h-full sm:h-auto max-w-4xl max-h-full sm:max-h-[90vh] bg-white sm:rounded-3xl shadow-2xl overflow-y-auto sm:overflow-hidden flex flex-col md:flex-row relative border-0 sm:border border-[var(--brand-gold-1)]/30"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={() => setViewProduct(false)}
              className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-white/90 backdrop-blur-md flex items-center justify-center text-[var(--brand-maroon)] hover:bg-[var(--brand-maroon)] hover:text-white transition-all shadow-md cursor-pointer"
              aria-label="Close details"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Left Section: Image Gallery & Thumbnails */}
            <div className="w-full md:w-1/2 p-4 sm:p-6 bg-[#fcf9f2] flex flex-col justify-between border-b md:border-b-0 md:border-r border-[var(--brand-maroon)]/10 shrink-0">
              {/* Main Product Image Container */}
              <div className="relative aspect-square w-full rounded-2xl overflow-hidden shadow-md bg-white mb-4 border border-[var(--brand-maroon)]/10 group">
                <ImageWithFallback
                  src={(selectedProduct.images && selectedProduct.images[activeImageIndex]) || selectedProduct.image}
                  alt={selectedProduct.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />

                {selectedProduct.popular && (
                  <div className="absolute top-4 left-4 bg-[var(--brand-gold-1)] text-[var(--brand-maroon)] px-3 py-1 rounded-lg font-semibold text-xs tracking-wider uppercase flex items-center gap-1 shadow-md">
                    <Sparkles className="w-3.5 h-3.5 fill-[var(--brand-maroon)] text-[var(--brand-maroon)]" />
                    Popular Choice
                  </div>
                )}
              </div>

              {/* Image Thumbnails Strip */}
              {selectedProduct.images && selectedProduct.images.length > 1 && (
                <div className="flex items-center gap-3 overflow-x-auto p-1 scrollbar-hide">
                  {selectedProduct.images.map((imgUrl: string, idx: number) => (
                    <button
                      key={idx}
                      onClick={() => setActiveImageIndex(idx)}
                      className={`relative w-16 h-16 rounded-xl overflow-hidden border-2 transition-all cursor-pointer flex-shrink-0 ${activeImageIndex === idx
                        ? "border-[var(--brand-gold-1)] ring-2 ring-[var(--brand-gold-1)]/40 scale-105 shadow-md"
                        : "border-transparent opacity-70 hover:opacity-100"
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

            {/* Right Section: Details & Specifications */}
            <div className="w-full md:w-1/2 p-4 sm:p-6 md:p-8 flex flex-col justify-between overflow-y-auto">
              <div>
                {/* Header Category & SKU */}
                <div className="flex items-center justify-between mb-2 pr-10 sm:pr-0">
                  <span className="text-xs font-semibold text-[var(--brand-gold-1)] uppercase tracking-widest bg-[var(--brand-gold-1)]/10 px-3 py-1 rounded-full border border-[var(--brand-gold-1)]/30">
                    {selectedProduct.category}
                  </span>
                  <span className="text-xs text-[var(--brand-maroon)]/60 font-mono">
                    SKU: {selectedProduct.sku || `PJ-00${selectedProduct.id}`}
                  </span>
                </div>

                {/* Title */}
                <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-[var(--brand-maroon)] mb-2">
                  {selectedProduct.name}
                </h2>

                {/* Specs Grid */}
                <div className="grid grid-cols-2 gap-3 mb-6 bg-[var(--brand-ivory)]/40 p-4 rounded-2xl border border-[var(--brand-maroon)]/10 text-sm">
                  <div>
                    <span className="text-xs text-[var(--brand-maroon)]/60 block">Metal & Purity</span>
                    <span className="font-semibold text-[var(--brand-maroon)]">{selectedProduct.metal}</span>
                  </div>
                  <div>
                    <span className="text-xs text-[var(--brand-maroon)]/60 block">Gross Weight</span>
                    <span className="font-semibold text-[var(--brand-maroon)]">{selectedProduct.weight}</span>
                  </div>
                  <div>
                    <span className="text-xs text-[var(--brand-maroon)]/60 block">Design Style</span>
                    <span className="font-semibold text-[var(--brand-maroon)]">{selectedProduct.style || "Traditional"}</span>
                  </div>
                  <div>
                    <span className="text-xs text-[var(--brand-maroon)]/60 block">Metal Color</span>
                    <span className="font-semibold text-[var(--brand-maroon)]">{selectedProduct.metalColor || "Yellow Gold"}</span>
                  </div>
                  {selectedProduct.purity && (
                    <div className="col-span-2 border-t border-[var(--brand-maroon)]/10 pt-2 mt-1">
                      <span className="text-xs text-[var(--brand-maroon)]/60 block">Certification</span>
                      <span className="font-semibold text-[var(--brand-maroon)] flex items-center gap-1">
                        <ShieldCheck className="w-4 h-4 text-emerald-600 inline shrink-0" /> {selectedProduct.purity}
                      </span>
                    </div>
                  )}
                </div>

                {/* Description */}
                {selectedProduct.description && (
                  <div className="mb-6">
                    <h4 className="text-xs font-bold text-[var(--brand-maroon)] uppercase tracking-wider mb-1">
                      Product Overview
                    </h4>
                    <p className="text-sm text-[var(--brand-maroon)]/70 leading-relaxed">
                      {selectedProduct.description}
                    </p>
                  </div>
                )}

                {/* Trust Highlights */}
                <div className="grid grid-cols-3 gap-2 py-3 border-y border-[var(--brand-maroon)]/10 mb-6 text-center text-[10px] sm:text-xs text-[var(--brand-maroon)]">
                  <div className="flex flex-col items-center gap-1">
                    <ShieldCheck className="w-5 h-5 text-[var(--brand-gold-1)]" />
                    <span>100% BIS Hallmarked</span>
                  </div>
                  <div className="flex flex-col items-center gap-1">
                    <Truck className="w-5 h-5 text-[var(--brand-gold-1)]" />
                    <span>Insured Express Delivery</span>
                  </div>
                  <div className="flex flex-col items-center gap-1">
                    <Award className="w-5 h-5 text-[var(--brand-gold-1)]" />
                    <span>Lifetime Buyback</span>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              {/* Enquiry Form - Slide-in Panel */}
              {showEnquiry ? (
                <div className="border border-[var(--brand-gold-1)]/30 rounded-2xl p-4 sm:p-5 bg-[var(--brand-ivory)]/40 mt-2">
                  {enquirySuccess ? (
                    <div className="flex flex-col items-center justify-center gap-3 py-4 text-center">
                      <div className="w-14 h-14 rounded-full bg-emerald-100 flex items-center justify-center">
                        <Check className="w-7 h-7 text-emerald-600" />
                      </div>
                      <p className="font-semibold text-[var(--brand-maroon)] text-lg">Enquiry Submitted!</p>
                      <p className="text-sm text-[var(--brand-maroon)]/60">Our team will reach out to you shortly regarding <span className="font-medium text-[var(--brand-maroon)]">{selectedProduct.name}</span>.</p>
                    </div>
                  ) : (
                    <>
                      <div className="flex items-center justify-between mb-4">
                        <h4 className="font-bold text-[var(--brand-maroon)] text-sm uppercase tracking-wider">Send Enquiry</h4>
                        <button onClick={() => { setShowEnquiry(false); setEnquiryError(""); }} className="text-[var(--brand-maroon)]/50 hover:text-[var(--brand-maroon)] transition-colors cursor-pointer">
                          <X className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="space-y-3">
                        <div>
                          <label className="text-xs font-semibold text-[var(--brand-maroon)]/70 block mb-1">Full Name *</label>
                          <input
                            type="text"
                            value={enquiryName}
                            onChange={(e) => setEnquiryName(e.target.value)}
                            placeholder="e.g. Ramesh Kumar"
                            className="w-full px-4 py-2.5 rounded-xl border border-[var(--brand-maroon)]/20 bg-white text-sm text-[var(--brand-maroon)] placeholder-[var(--brand-maroon)]/40 focus:outline-none focus:ring-2 focus:ring-[var(--brand-gold-1)] transition-all"
                          />
                        </div>
                        <div>
                          <label className="text-xs font-semibold text-[var(--brand-maroon)]/70 block mb-1">Phone Number *</label>
                          <div className="relative">
                            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-[var(--brand-maroon)]/60 font-medium">+91</span>
                            <input
                              type="tel"
                              value={enquiryPhone}
                              onChange={(e) => setEnquiryPhone(e.target.value.replace(/\D/g, "").slice(0, 10))}
                              placeholder="9876543210"
                              className="w-full pl-12 pr-4 py-2.5 rounded-xl border border-[var(--brand-maroon)]/20 bg-white text-sm text-[var(--brand-maroon)] placeholder-[var(--brand-maroon)]/40 focus:outline-none focus:ring-2 focus:ring-[var(--brand-gold-1)] transition-all"
                            />
                          </div>
                        </div>

                        {enquiryError && (
                          <p className="text-xs text-red-500 font-medium">{enquiryError}</p>
                        )}

                        <p className="text-xs text-[var(--brand-maroon)]/50">
                          Enquiry for: <span className="font-semibold text-[var(--brand-maroon)]">{selectedProduct.name}</span> ({selectedProduct.sku})
                        </p>

                        <button
                          onClick={handleSubmitEnquiry}
                          disabled={enquirySubmitting}
                          className="w-full py-3 rounded-xl bg-[var(--brand-maroon)] text-white font-semibold text-sm flex items-center justify-center gap-2 hover:bg-[var(--brand-maroon)]/90 transition-all disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer shadow-md"
                        >
                          {enquirySubmitting ? (
                            <span className="animate-pulse">Submitting...</span>
                          ) : (
                            <><Phone className="w-4 h-4 text-[var(--brand-gold-1)]" /> Submit Enquiry</>
                          )}
                        </button>
                      </div>
                    </>
                  )}
                </div>
              ) : (
                <div className="flex flex-col sm:flex-row items-center gap-3">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      requireAuth(
                        () => handleToggleWishlist(selectedProduct.id),
                        "Sign in to add this item to your wishlist"
                      );
                    }}
                    className={`w-full sm:flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-xl border font-semibold text-sm transition-all cursor-pointer ${wishlist.has(selectedProduct.id)
                      ? "bg-red-50 border-red-200 text-red-600 hover:bg-red-100"
                      : "border-[var(--brand-maroon)]/20 text-[var(--brand-maroon)] hover:bg-[var(--brand-maroon)]/5"
                      }`}
                  >
                    <Heart className={`w-4 h-4 ${wishlist.has(selectedProduct.id) ? "fill-red-500 text-red-500" : ""}`} />
                    {wishlist.has(selectedProduct.id) ? "In Wishlist" : "Add to Wishlist"}
                  </button>

                  <button
                    onClick={() => {
                      requireAuth(
                        () => { setShowEnquiry(true); setEnquiryError(""); },
                        "Sign in to send an enquiry for this product"
                      );
                    }}
                    className="w-full sm:flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[var(--brand-maroon)] text-white font-semibold text-sm hover:bg-[var(--brand-maroon)]/90 transition-all shadow-md cursor-pointer"
                  >
                    <Phone className="w-4 h-4 text-[var(--brand-gold-1)]" />
                    Inquire Now
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}    </div>
  );
}