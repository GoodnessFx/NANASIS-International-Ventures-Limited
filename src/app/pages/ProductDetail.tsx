import React, { useState } from "react";
import { useParams, Link } from "react-router";
import { ArrowLeft, Plus, Minus, Share2, ShieldCheck, Truck, RotateCcw } from "lucide-react";
import { products } from "../data/products";
import { motion } from "motion/react";
import { toast } from "sonner";
import { WhatsAppIcon } from "../components/ui/WhatsAppIcon";

export function ProductDetail() {
  const { id } = useParams<{ id: string }>();
  const product = products.find((p) => p.id === id);

  const [selectedColor, setSelectedColor] = useState(product?.colors[0] || "");
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);

  const handleColorSelect = (color: string, index: number) => {
    setSelectedColor(color);
    if (product && index < product.images.length) {
      setSelectedImage(index);
    }
  };

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-black mb-4 text-primary">Product Not Found</h1>
          <Link to="/shop" className="text-accent font-bold hover:underline">
            Back to Shop
          </Link>
        </div>
      </div>
    );
  }

  const relatedProducts = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const handleWhatsAppOrder = () => {
    const message = encodeURIComponent(
      `Hi NANASIS! 🏠\n\nI want to order:\n\n📦 Item: ${product.name}\n🎨 Style/Colour: ${selectedColor}\n🔢 Qty: ${quantity}\n💰 Total: ₦${(product.price * quantity).toLocaleString()}\n\n📍 Deliver to: [Please enter address]\n📱 My number: [Please enter phone]\n\nIs this available?`
    );
    window.open(`https://wa.me/2347033801409?text=${message}`, "_blank");
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: product.name,
        text: `Check out ${product.name} from NANASIS!`,
        url: window.location.href,
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      toast.success("Link copied to clipboard!");
    }
  };

  return (
    <div className="min-h-screen py-8 px-4 max-w-7xl mx-auto">
      {/* Breadcrumb */}
      <div className="mb-6">
        <Link
          to="/shop"
          className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary font-medium transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Shop
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Image Gallery */}
        <div>
          <motion.div
            key={selectedImage}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mb-4 rounded-xl overflow-hidden bg-white border border-border/20 min-h-[500px] flex items-center justify-center shadow-sm p-8"
          >
            {product.images.length > 0 ? (
              <img
                src={product.images[selectedImage]}
                alt={product.name}
                className="w-full h-[500px] object-contain"
              />
            ) : (
              <div className="flex flex-col items-center justify-center p-12 text-center">
                <p className="font-black text-3xl md:text-5xl text-muted-foreground/20 uppercase tracking-[0.2em]">
                  Coming Soon
                </p>
              </div>
            )}
          </motion.div>
          
          {product.images.length > 1 && (
            <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide">
              {product.images.map((img, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={`flex-none w-24 rounded-lg overflow-hidden border-2 bg-white ${
                    selectedImage === index ? "border-accent shadow-md" : "border-border/20 opacity-70 hover:opacity-100"
                  } transition-all`}
                >
                  <img
                    src={img}
                    alt={`${product.name} thumbnail ${index + 1}`}
                    className="w-full h-24 object-contain p-2"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Product Info */}
        <div className="lg:py-4">
          <div className="flex flex-wrap gap-2 mb-4">
            {product.isNew && (
              <span className="inline-block bg-accent text-primary px-3 py-1 rounded-full text-xs font-bold tracking-wider uppercase shadow-sm">
                New Arrival
              </span>
            )}
            {product.isBestSeller && (
              <span className="inline-block bg-primary text-primary-foreground px-3 py-1 rounded-full text-xs font-bold tracking-wider uppercase shadow-sm">
                Best Seller
              </span>
            )}
          </div>
          
          <h1 className="text-4xl lg:text-5xl font-black mb-4 text-primary leading-tight">{product.name}</h1>
          <p className="text-4xl font-black text-accent mb-6">
            ₦{product.price.toLocaleString()}
          </p>

          <p className="text-muted-foreground text-lg mb-8 leading-relaxed">{product.description}</p>

          {/* Stock Status */}
          <div className="flex items-center gap-2 mb-8">
            <div className={`w-3 h-3 rounded-full ${product.stock <= 5 ? "bg-destructive animate-pulse" : "bg-green-500"}`}></div>
            {product.stock <= 5 ? (
              <p className="text-destructive font-bold text-sm uppercase tracking-wider">
                Hurry, only {product.stock} left in stock!
              </p>
            ) : (
              <p className="text-green-600 font-bold text-sm uppercase tracking-wider">In Stock & Ready to Ship</p>
            )}
          </div>

          {/* Color/Style Selector */}
          <div className="mb-8">
            <label className="block font-bold mb-3 uppercase tracking-wider text-sm">
              Style/Colour: <span className="text-accent ml-2">{selectedColor}</span>
            </label>
            <div className="flex flex-wrap gap-3">
              {product.colors.map((color, index) => (
                <button
                  key={color}
                  onClick={() => handleColorSelect(color, index)}
                  className={`px-5 py-3 rounded-lg border-2 font-medium transition-all ${
                    selectedColor === color
                      ? "border-accent bg-accent/5 text-primary shadow-sm"
                      : "border-border/30 hover:border-accent hover:bg-muted"
                  }`}
                >
                  {color}
                </button>
              ))}
            </div>
          </div>

          {/* Quantity Selector */}
          <div className="mb-8">
            <label className="block font-bold mb-3 uppercase tracking-wider text-sm">Quantity</label>
            <div className="flex items-center gap-4">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="p-3 bg-muted rounded-lg hover:bg-border transition-colors border border-border/20"
              >
                <Minus className="w-5 h-5" />
              </button>
              <span className="text-2xl font-bold w-12 text-center">{quantity}</span>
              <button
                onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                className="p-3 bg-muted rounded-lg hover:bg-border transition-colors border border-border/20"
              >
                <Plus className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="space-y-4 mb-8">
            <button
              onClick={handleWhatsAppOrder}
              className="w-full flex items-center justify-center gap-3 bg-[#25D366] text-white px-6 py-5 rounded-xl font-black text-lg hover:bg-[#128C7E] hover:shadow-lg transition-all shadow-md uppercase tracking-widest"
            >
              <WhatsAppIcon className="w-6 h-6" />
              Order via WhatsApp
            </button>
          </div>

          {/* Trust Badges */}
          <div className="grid grid-cols-3 gap-4 border-y border-border/20 py-6 mb-8">
            <div className="flex flex-col items-center text-center gap-2">
              <ShieldCheck className="w-6 h-6 text-accent" />
              <span className="text-xs font-bold text-muted-foreground uppercase tracking-wider">Premium<br/>Quality</span>
            </div>
            <div className="flex flex-col items-center text-center gap-2 border-x border-border/20 px-2">
              <Truck className="w-6 h-6 text-accent" />
              <span className="text-xs font-bold text-muted-foreground uppercase tracking-wider">Nationwide<br/>Delivery</span>
            </div>
            <div className="flex flex-col items-center text-center gap-2">
              <RotateCcw className="w-6 h-6 text-accent" />
              <span className="text-xs font-bold text-muted-foreground uppercase tracking-wider">Original<br/>Items</span>
            </div>
          </div>

          {/* Share Button */}
          <button
            onClick={handleShare}
            className="flex items-center gap-2 text-muted-foreground hover:text-primary font-medium transition-colors mb-8"
          >
            <Share2 className="w-5 h-5" />
            Share this item
          </button>

          {/* Product Details Accordions */}
          <div className="space-y-4">
            <details className="group bg-muted/30 rounded-lg open:bg-muted/50 transition-colors">
              <summary className="font-bold cursor-pointer p-4 flex items-center justify-between outline-none">
                <span>Product Specifications</span>
                <span className="text-xl group-open:rotate-45 transition-transform">+</span>
              </summary>
              <div className="p-4 pt-0 text-muted-foreground leading-relaxed">
                Premium grade materials designed for durability and daily use. Easy to clean and maintain. Check packaging for specific care instructions.
              </div>
            </details>
            <details className="group bg-muted/30 rounded-lg open:bg-muted/50 transition-colors">
              <summary className="font-bold cursor-pointer p-4 flex items-center justify-between outline-none">
                <span>Shipping & Delivery</span>
                <span className="text-xl group-open:rotate-45 transition-transform">+</span>
              </summary>
              <div className="p-4 pt-0 text-muted-foreground leading-relaxed">
                Delivery across Lagos within 1-3 business days. Nationwide delivery outside Lagos within 3-7 business days. Delivery fees apply based on location.
              </div>
            </details>
            <details className="group bg-muted/30 rounded-lg open:bg-muted/50 transition-colors">
              <summary className="font-bold cursor-pointer p-4 flex items-center justify-between outline-none">
                <span>Why Choose NANASIS?</span>
                <span className="text-xl group-open:rotate-45 transition-transform">+</span>
              </summary>
              <div className="p-4 pt-0 text-muted-foreground leading-relaxed">
                As a trusted women-owned business, we import only authentic products. We stand by the quality of our items and ensure every customer gets the best value for their home.
              </div>
            </details>
          </div>
        </div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="mt-24 border-t border-border/20 pt-16">
          <h2 className="text-3xl font-black mb-10 text-center uppercase tracking-wider">Related Items</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {relatedProducts.map((relatedProduct) => (
              <Link
                key={relatedProduct.id}
                to={`/product/${relatedProduct.id}`}
                className="group bg-white rounded-xl overflow-hidden shadow-sm border border-border/30 hover:shadow-xl transition-all duration-300 flex flex-col"
              >
                <div className="relative overflow-hidden bg-white p-4 h-64 flex items-center justify-center">
                  <img
                    src={relatedProduct.images[0]}
                    alt={relatedProduct.name}
                    className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-500 ease-out"
                  />
                </div>
                <div className="p-5 flex flex-col flex-1 border-t border-border/10 bg-muted/10">
                  <h3 className="font-bold mb-2 leading-tight line-clamp-2 text-lg">{relatedProduct.name}</h3>
                  <p className="text-2xl font-black text-primary mt-auto">₦{relatedProduct.price.toLocaleString()}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
