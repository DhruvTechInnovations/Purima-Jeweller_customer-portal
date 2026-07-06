import {
  Calendar,
  User,
  ArrowRight,
  Clock,
} from "lucide-react";
import { Link } from "react-router-dom";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

export default function Blog() {
  const featuredPost = {
    id: 1,
    title:
      "Complete Guide to Gold Jewellery Care: Preserve Your Precious Pieces",
    excerpt:
      "Learn professional tips and techniques to maintain the brilliance and longevity of your gold jewellery collection.",
    image:
      "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=1200&h=600&fit=crop",
    category: "Care Tips",
    author: "Priya Sharma",
    date: "April 15, 2026",
    readTime: "8 min read",
  };

  const posts = [
    {
      id: 2,
      title:
        "10 Trending Bridal Jewellery Designs for 2026 Weddings",
      excerpt:
        "Discover the latest trends in bridal jewellery that are making waves this wedding season.",
      image:
        "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=600&h=400&fit=crop",
      category: "Trends",
      author: "Rajesh Sharma",
      date: "April 10, 2026",
      readTime: "6 min read",
    },
    {
      id: 3,
      title: "Understanding Gold Purity: 22K vs 24K Explained",
      excerpt:
        "A comprehensive guide to help you make informed decisions when purchasing gold jewellery.",
      image:
        "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=600&h=400&fit=crop",
      category: "Education",
      author: "Amit Patel",
      date: "April 5, 2026",
      readTime: "5 min read",
    },
    {
      id: 4,
      title: "How to Choose the Perfect Engagement Ring",
      excerpt:
        "Expert advice on selecting an engagement ring that matches your style and budget perfectly.",
      image:
        "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=600&h=400&fit=crop",
      category: "Buying Guide",
      author: "Priya Sharma",
      date: "March 28, 2026",
      readTime: "7 min read",
    },
    {
      id: 5,
      title: "Traditional vs Modern: Mixing Jewellery Styles",
      excerpt:
        "Learn how to blend traditional and contemporary jewellery for a unique, personalized look.",
      image:
        "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=600&h=400&fit=crop",
      category: "Style Tips",
      author: "Rajesh Sharma",
      date: "March 20, 2026",
      readTime: "5 min read",
    },
    {
      id: 6,
      title:
        "Gold Savings Schemes: Your Path to Smart Investment",
      excerpt:
        "Understand how gold savings schemes can help you build wealth while acquiring beautiful jewellery.",
      image:
        "https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?w=600&h=400&fit=crop",
      category: "Finance",
      author: "Amit Patel",
      date: "March 15, 2026",
      readTime: "6 min read",
    },
  ];

  const categories = [
    "All",
    "Care Tips",
    "Trends",
    "Education",
    "Buying Guide",
    "Style Tips",
    "Finance",
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-[var(--brand-ivory)] to-white">
      {/* Header */}
      <section className="bg-gradient-to-br from-[var(--brand-maroon)] to-[var(--brand-maroon)]/90 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="  font-bold text-5xl lg:text-6xl mb-6">
            Blog & Jewellery Care
          </h1>
          <p className="text-xl text-white/90 max-w-2xl mx-auto">
            Expert insights, care tips, and style inspiration
            from our jewellery specialists
          </p>
        </div>
      </section>

      {/* Featured Post */}
      <section className="py-16 -mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            to={`/blog/${featuredPost.id}`}
            className="block bg-white rounded-3xl shadow-2xl overflow-hidden hover:shadow-3xl transition-all group"
          >
            <div className="grid lg:grid-cols-2">
              <div className="relative aspect-[16/10] lg:aspect-auto overflow-hidden">
                <ImageWithFallback
                  src={featuredPost.image}
                  alt={featuredPost.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-6 left-6 bg-[var(--brand-gold-1)] text-[var(--brand-maroon)] px-4 py-2 rounded-lg font-semibold">
                  Featured
                </div>
              </div>
              <div className="p-8 lg:p-12 flex flex-col justify-center">
                <div className="inline-flex items-center space-x-2 text-[var(--brand-gold-1)] font-semibold mb-4">
                  <span>{featuredPost.category}</span>
                </div>
                <h2 className="  font-bold text-3xl lg:text-4xl text-[var(--brand-maroon)] mb-4 group-hover:text-[var(--brand-gold-1)] transition-colors">
                  {featuredPost.title}
                </h2>
                <p className="text-lg text-[var(--brand-maroon)]/70 mb-6 leading-relaxed">
                  {featuredPost.excerpt}
                </p>
                <div className="flex items-center space-x-6 text-sm text-[var(--brand-maroon)]/60 mb-6">
                  <div className="flex items-center space-x-2">
                    <User className="w-4 h-4" />
                    <span>{featuredPost.author}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Calendar className="w-4 h-4" />
                    <span>{featuredPost.date}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Clock className="w-4 h-4" />
                    <span>{featuredPost.readTime}</span>
                  </div>
                </div>
                <div className="flex items-center text-[var(--brand-maroon)] font-semibold group-hover:text-[var(--brand-gold-1)] transition-colors">
                  Read Full Article
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-2 transition-transform" />
                </div>
              </div>
            </div>
          </Link>
        </div>
      </section>

      {/* Categories */}
      <section className="py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-3 justify-center">
            {categories.map((category) => (
              <button
                key={category}
                className="px-6 py-2.5 bg-white border-2 border-[var(--brand-maroon)]/20 text-[var(--brand-maroon)] rounded-xl font-semibold hover:border-[var(--brand-gold-1)] hover:bg-[var(--brand-gold-1)]/10 transition-all"
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Blog Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts.map((post) => (
              <Link
                key={post.id}
                to={`/blog/${post.id}`}
                className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all group"
              >
                <div className="relative aspect-video overflow-hidden">
                  <ImageWithFallback
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4 bg-[var(--brand-gold-1)] text-[var(--brand-maroon)] px-3 py-1.5 rounded-lg font-semibold text-sm">
                    {post.category}
                  </div>
                </div>
                <div className="p-6">
                  <h3 className=" font-semibold text-xl text-[var(--brand-maroon)] mb-3 group-hover:text-[var(--brand-gold-1)] transition-colors line-clamp-2">
                    {post.title}
                  </h3>
                  <p className="text-[var(--brand-maroon)]/70 mb-4 line-clamp-2">
                    {post.excerpt}
                  </p>
                  <div className="flex items-center justify-between text-sm text-[var(--brand-maroon)]/60">
                    <div className="flex items-center space-x-10">
                      <User className="w-4 h-4" />
                      <span>{post.author}</span>
                    </div>
                    <div className="flex items-center space-x-10">
                      <Clock className="w-4 h-4" />
                      <span>{post.readTime}</span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}