"use client";

import { Heart, X, ShoppingBag, RefreshCw } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import Link from 'next/link';
import { useEffect, useState } from 'react';

// Type definition for a wishlist item
export type WishlistItem = {
  id: number;
  name: string;
  price: number;
  weight: string;
  metal: string;
  image: string;
  category: string;
  inStock: boolean;
};

export default function Wishlist() {
  // Fetch wishlist items from API
  const [wishlistItems, setWishlistItems] = useState<WishlistItem[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    const fetchWishlist = async () => {
      try {
        setIsLoading(true)
        const res = await fetch(`http://localhost:3005/api/v1/wishlist`, {
          credentials: 'include'
        });
        const data = await res.json();
        console.log(data.data)
        const paresedData = data.data
        if (data.success) {
          setWishlistItems(paresedData || []);
        }
      } catch (err) {
        console.error('Failed to fetch wishlist', err);
      } finally {
        setIsLoading(false);
      }
    };
    fetchWishlist();
  }, []);
  if (isLoading) {
    return (
      <div className="min-h-screen bg-[var(--brand-ivory)] flex items-center justify-center">
        <h1>loading...</h1>
      </div>
    )
  }
  async function handleDelete(id: any): Promise<void> {
    const res = await fetch(`http://localhost:3005/api/v1/wishlist/toggle/${id}`, {
      method: 'DELETE',
      headers: { 'Content-Type': 'application/json' },
    });
    const data = await res.json();
    if (data.success) {
      setWishlistItems(wishlistItems.filter((item: any) => item.id !== id));
    }
  }

  return (
    <div className="min-h-screen bg-[var(--brand-ivory)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h1 className="font-['Playfair_Display'] font-bold text-4xl lg:text-5xl text-[var(--brand-maroon)]">
              My Wishlist
            </h1>
            <div className="flex items-center space-x-2 bg-white px-4 py-2 rounded-xl shadow-sm">
              <RefreshCw className="w-4 h-4 text-green-600" />
              <span className="text-sm font-semibold text-[var(--brand-maroon)]">Synced with mobile app</span>
            </div>
          </div>
          <p className="text-lg text-[var(--brand-maroon)]/70">
            {wishlistItems.length} items saved for later
          </p>
        </div>

        {/* Wishlist Grid */}
        {wishlistItems.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {wishlistItems?.filter((item: any) => item !== null)?.map((item: any, index: number) => (
              <div
                key={index}
                className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 group relative"
              >
                {/* Remove Button */}
                <button className="absolute top-4 right-4 z-10 w-10 h-10 bg-white/95 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-red-50 transition-all group/remove shadow-md"
                  onClick={() => handleDelete(item.id)}

                >
                  <X className="w-5 h-5 text-[var(--brand-maroon)] group-hover/remove:text-red-500 transition-colors" />
                </button>

                {/* Stock Status Badge */}
                {/* {!item.inStock && (
                  <div className="absolute top-4 left-4 z-10 bg-red-500 text-white px-3 py-1.5 rounded-lg font-semibold text-sm shadow-md">
                    Out of Stock
                  </div>
                )} */}

                {/* Image */}
                <div className="relative aspect-square overflow-hidden">
                  <ImageWithFallback
                    src={item?.image}
                    // alt={item.name}
                    className={`w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 ${true ? 'opacity-100' : ''
                      }`}
                  />
                  <div className="absolute bottom-4 left-4 bg-[var(--brand-gold-1)] text-[var(--brand-maroon)] px-3 py-1.5 rounded-lg font-semibold text-sm">
                    {item.category}
                  </div>
                </div>

                {/* Details */}
                <div className="p-5">
                  <h3 className="font-['Playfair_Display'] font-semibold text-xl text-[var(--brand-maroon)] mb-2">
                    {item.name}
                  </h3>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-sm text-[var(--brand-maroon)]/60">{item.metal}</span>
                    <span className="text-sm text-[var(--brand-maroon)]/60">{item.weight}</span>
                  </div>
                  {/* <div className="flex items-center justify-between">
                    <span className="text-2xl font-bold text-[var(--brand-maroon)]">
                      ₹{item.price}
                    </span>
                  </div> */}

                  {/* Action Buttons */}
                  <div className="mt-4 flex space-x-3">
                    <Link
                      href={`/product/${item.id}`}
                      className="flex-1 flex items-center justify-center px-4 py-2.5 bg-[var(--brand-maroon)] text-white rounded-xl font-semibold hover:bg-[var(--brand-maroon)]/90 transition-colors text-sm"
                    >
                      View Details
                    </Link>
                    {item.inStock && (
                      <button className="w-12 h-12 bg-[var(--brand-gold-1)] hover:bg-[var(--brand-gold-2)] rounded-xl flex items-center justify-center transition-colors">
                        <ShoppingBag className="w-5 h-5 text-[var(--brand-maroon)]" />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-3xl shadow-xl p-16 text-center">
            <div className="w-24 h-24 bg-[var(--brand-ivory)] rounded-full flex items-center justify-center mx-auto mb-6">
              <Heart className="w-12 h-12 text-[var(--brand-maroon)]/30" />
            </div>
            <h2 className="font-['Playfair_Display'] font-bold text-3xl text-[var(--brand-maroon)] mb-3">
              Your wishlist is empty
            </h2>
            <p className="text-lg text-[var(--brand-maroon)]/70 mb-8 max-w-md mx-auto">
              Start adding your favorite jewellery pieces to keep track of what you love
            </p>
            <Link
              href="/catalogue"
              className="inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-[var(--brand-maroon)] to-[var(--brand-maroon)]/90 text-white rounded-xl font-semibold hover:shadow-lg transition-all"
            >
              Explore Collections
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
