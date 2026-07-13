"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import {
  Calendar,
  User,
  Clock,
  ArrowLeft,
  Share2,
} from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export default function BlogPost() {
  const { id } = useParams();

  const post = {
    id: 1,
    title:
      "Complete Guide to Gold Jewellery Care: Preserve Your Precious Pieces",
    image:
      "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=1200&h=600&fit=crop",
    category: "Care Tips",
    author: "Priya Sharma",
    date: "April 15, 2026",
    readTime: "8 min read",
    content: `
      <p>Gold jewellery is not just an investment; it's a treasure that holds sentimental value and timeless beauty. Proper care and maintenance can ensure that your precious pieces retain their lustre and charm for generations to come.</p>

      <h2>Daily Care Essentials</h2>
      <p>The first step in maintaining your gold jewellery is understanding how to care for it on a daily basis. Always remove your jewellery before engaging in activities that might expose it to chemicals, such as swimming, cleaning, or applying cosmetics.</p>

      <p>When wearing gold jewellery, put it on last after applying makeup, perfume, and hair products. These products can cause buildup and dull the shine of your gold pieces over time.</p>

      <h2>Cleaning Your Gold Jewellery</h2>
      <p>Regular cleaning is essential to maintain the brilliance of your gold pieces. Here's a simple method you can use at home:</p>

      <ul>
        <li>Mix a few drops of mild dish soap with warm water</li>
        <li>Soak your gold jewellery for 10-15 minutes</li>
        <li>Gently brush with a soft-bristled toothbrush</li>
        <li>Rinse thoroughly with clean water</li>
        <li>Pat dry with a soft, lint-free cloth</li>
      </ul>

      <p>For pieces with gemstones or intricate designs, extra care is needed. Avoid harsh chemicals and ultrasonic cleaners unless recommended by a professional.</p>

      <h2>Proper Storage</h2>
      <p>How you store your gold jewellery is just as important as how you clean it. Each piece should be stored separately to prevent scratches. Use soft cloth pouches or lined jewellery boxes with individual compartments.</p>

      <p>Keep your jewellery away from direct sunlight and extreme temperatures. A cool, dry place is ideal. Consider using anti-tarnish strips in your storage area for added protection.</p>

      <h2>Professional Maintenance</h2>
      <p>While home care is important, professional cleaning and inspection should be done annually. At Purnima Jewellers, we offer complimentary professional cleaning services for all our customers.</p>

      <p>Professional jewellers can check for loose stones, worn prongs, and other potential issues that might not be visible to the untrained eye. This preventive care can save you from costly repairs later.</p>

      <h2>Special Considerations for Different Types</h2>
      <p>22K and 24K gold require slightly different care approaches. Higher karat gold is softer and more prone to scratches, so handle these pieces with extra care. Remove them during physical activities or manual work.</p>

      <p>For gold-plated jewellery, be even more gentle. Avoid abrasive materials and minimize exposure to water and chemicals, as the plating can wear off over time.</p>

      <h2>Common Mistakes to Avoid</h2>
      <p>Never use harsh chemicals like bleach, chlorine, or acetone on your gold jewellery. These substances can cause discoloration and damage. Also avoid sleeping with your jewellery on, as this can lead to unnecessary wear and tear.</p>

      <p>Don't store different types of jewellery together. Harder materials can scratch softer gold, and different metals can react with each other, causing tarnishing.</p>

      <h2>Conclusion</h2>
      <p>With proper care and attention, your gold jewellery will maintain its beauty and value for years to come. Remember that a little preventive care goes a long way in preserving your precious pieces.</p>

      <p>Visit any Purnima Jewellers showroom for complimentary professional cleaning and care advice from our experts. We're committed to helping you keep your treasures looking as brilliant as the day you bought them.</p>
    `,
  };

  const relatedPosts = [
    {
      id: 2,
      title: "10 Trending Bridal Jewellery Designs",
      image:
        "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=400&h=300&fit=crop",
      category: "Trends",
    },
    {
      id: 3,
      title: "Understanding Gold Purity",
      image:
        "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=400&h=300&fit=crop",
      category: "Education",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-[var(--brand-ivory)] to-white">
      {/* Back Button */}
      <div className="bg-white border-b border-[var(--brand-maroon)]/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <Link
            href="/blog"
            className="inline-flex items-center text-[var(--brand-maroon)] hover:text-[var(--brand-gold-1)] transition-colors font-semibold"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            Back to Blog
          </Link>
        </div>
      </div>

      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Category Badge */}
        <div className="mb-6">
          <span className="inline-block bg-[var(--brand-gold-1)] text-[var(--brand-maroon)] px-4 py-2 rounded-lg font-semibold">
            {post.category}
          </span>
        </div>

        {/* Title */}
        <h1 className="font-bold text-4xl lg:text-5xl text-[var(--brand-maroon)] mb-6 leading-tight">
          {post.title}
        </h1>

        {/* Meta Information */}
        <div className="flex flex-wrap items-center gap-6 text-[var(--brand-maroon)]/60 mb-8 pb-8 border-b border-[var(--brand-maroon)]/10">
          <div className="flex items-center space-x-2">
            <User className="w-5 h-5" />
            <span className="font-medium">{post.author}</span>
          </div>
          <div className="flex items-center space-x-2">
            <Calendar className="w-5 h-5" />
            <span>{post.date}</span>
          </div>
          <div className="flex items-center space-x-2">
            <Clock className="w-5 h-5" />
            <span>{post.readTime}</span>
          </div>
          <button className="ml-auto flex items-center space-x-2 text-[var(--brand-maroon)] hover:text-[var(--brand-gold-1)] transition-colors font-semibold">
            <Share2 className="w-5 h-5" />
            <span>Share</span>
          </button>
        </div>

        {/* Featured Image */}
        <div className="rounded-3xl overflow-hidden shadow-2xl mb-12">
          <ImageWithFallback
            src={post.image}
            alt={post.title}
            className="w-full aspect-[21/9] object-cover"
          />
        </div>

        {/* Content */}
        <div
          className="prose prose-lg max-w-none
            prose-headings:  prose-headings:text-[var(--brand-maroon)] prose-headings:font-semibold
            prose-h2:text-3xl prose-h2:mt-12 prose-h2:mb-6
            prose-h3:text-2xl prose-h3:mt-8 prose-h3:mb-4
            prose-p:text-[var(--brand-maroon)]/70 prose-p:leading-relaxed prose-p:mb-6
            prose-ul:text-[var(--brand-maroon)]/70 prose-ul:my-6
            prose-li:my-2
            prose-strong:text-[var(--brand-maroon)] prose-strong:font-semibold"
          dangerouslySetInnerHTML={{ __html: post.content }}
        />

        {/* Author Box */}
        <div className="mt-16 bg-gradient-to-r from-[var(--brand-ivory)] to-white rounded-2xl p-8 border border-[var(--brand-maroon)]/10">
          <div className="flex items-start space-x-6">
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[var(--brand-maroon)] to-[var(--brand-maroon)]/80 flex items-center justify-center flex-shrink-0">
              <User className="w-10 h-10 text-[var(--brand-gold-1)]" />
            </div>
            <div>
              <h3 className="  font-semibold text-2xl text-[var(--brand-maroon)] mb-2">
                About {post.author}
              </h3>
              <p className="text-[var(--brand-maroon)]/70 leading-relaxed">
                {post.author} is the Design Director at Purnima
                Jewellers with over 15 years of experience in
                luxury jewellery design and customer care. She
                is passionate about helping customers preserve
                and enjoy their precious pieces.
              </p>
            </div>
          </div>
        </div>
      </article>

      {/* Related Posts */}
      <section className="bg-white py-16 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="  font-bold text-3xl text-[var(--brand-maroon)] mb-8">
            Related Articles
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            {relatedPosts.map((relatedPost) => (
              <Link
                key={relatedPost.id}
                href={`/blog/${relatedPost.id}`}
                className="group bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all"
              >
                <div className="relative aspect-video overflow-hidden">
                  <ImageWithFallback
                    src={relatedPost.image}
                    alt={relatedPost.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4 bg-[var(--brand-gold-1)] text-[var(--brand-maroon)] px-3 py-1.5 rounded-lg font-semibold text-sm">
                    {relatedPost.category}
                  </div>
                </div>
                <div className="p-6">
                  <h3 className=" font-semibold text-xl text-[var(--brand-maroon)] group-hover:text-[var(--brand-gold-1)] transition-colors">
                    {relatedPost.title}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}