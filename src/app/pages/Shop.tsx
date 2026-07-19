import React, { useState } from "react";
import { Link } from "react-router";
import { Filter, X } from "lucide-react";
import { products } from "../data/products";
import { motion } from "motion/react";

type Category = "all" | "cookware" | "cutlery" | "storage" | "utensils" | "organization" | "appliances" | "bakeware";
type SortBy = "newest" | "price-low" | "price-high" | "best-selling";

export function Shop() {
  const [selectedCategory, setSelectedCategory] = useState<Category>("all");
  const [sortBy, setSortBy] = useState<SortBy>("newest");
  const [filterOpen, setFilterOpen] = useState(false);

  const handleWhatsAppOrder = (productName: string) => {
    const message = encodeURIComponent(
      `Hi NANASIS, I'm interested in ordering the ${productName}. Is it available?`
    );
    window.open(`https://wa.me/2347033801409?text=${message}`, "_blank");
  };

  const filteredProducts = products
    .filter((p) => selectedCategory === "all" || p.category === selectedCategory)
    .sort((a, b) => {
      switch (sortBy) {
        case "price-low":
          return a.price - b.price;
        case "price-high":
          return b.price - a.price;
        case "best-selling":
          return (b.isBestSeller ? 1 : 0) - (a.isBestSeller ? 1 : 0);
        case "newest":
        default:
          return (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0);
      }
    });

  return (
    <div className="min-h-screen py-8 px-4 max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-8 border-b border-border/20 pb-4">
        <h1 className="text-4xl font-black mb-2 text-primary">Shop All Products</h1>
        <p className="text-muted-foreground">
          {filteredProducts.length} premium kitchen & household items
        </p>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Mobile Filter Toggle */}
        <button
          onClick={() => setFilterOpen(!filterOpen)}
          className="lg:hidden flex items-center gap-2 bg-primary text-primary-foreground px-4 py-3 rounded-lg font-medium shadow-md"
        >
          <Filter className="w-5 h-5" />
          Filters
        </button>

        {/* Sidebar Filters */}
        <aside
          className={`${
            filterOpen ? "block" : "hidden"
          } lg:block w-full lg:w-64 space-y-6 bg-white border border-border/20 p-6 rounded-lg shadow-sm h-fit`}
        >
          <div className="flex items-center justify-between lg:hidden border-b border-border pb-4 mb-4">
            <h3 className="font-bold text-lg">Filters</h3>
            <button onClick={() => setFilterOpen(false)}>
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Category Filter */}
          <div>
            <h3 className="font-bold mb-4 uppercase tracking-wider text-sm">Category</h3>
            <div className="space-y-3">
              {[
                { value: "all", label: "All Products" },
                { value: "cookware", label: "Cookware" },
                { value: "cutlery", label: "Cutlery" },
                { value: "storage", label: "Storage" },
                { value: "utensils", label: "Utensils" },
                { value: "organization", label: "Organization" },
                { value: "appliances", label: "Appliances" },
                { value: "bakeware", label: "Bakeware" },
              ].map((cat) => (
                <label key={cat.value} className="flex items-center gap-3 cursor-pointer group">
                  <div className="relative flex items-center justify-center">
                    <input
                      type="radio"
                      name="category"
                      value={cat.value}
                      checked={selectedCategory === cat.value}
                      onChange={(e) => {
                        setSelectedCategory(e.target.value as Category);
                        setFilterOpen(false);
                      }}
                      className="peer appearance-none w-5 h-5 border-2 border-muted-foreground/30 rounded-full checked:border-accent transition-all cursor-pointer"
                    />
                    <div className="absolute w-2.5 h-2.5 rounded-full bg-accent opacity-0 peer-checked:opacity-100 transition-all pointer-events-none"></div>
                  </div>
                  <span className="font-medium group-hover:text-accent transition-colors">
                    {cat.label}
                  </span>
                </label>
              ))}
            </div>
          </div>

          {/* Sort By */}
          <div className="pt-6 border-t border-border/40">
            <h3 className="font-bold mb-4 uppercase tracking-wider text-sm">Sort By</h3>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortBy)}
              className="w-full bg-muted/50 px-4 py-3 rounded-md border border-border outline-none focus:border-accent transition-colors font-medium"
            >
              <option value="newest">Newest</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="best-selling">Best Selling</option>
            </select>
          </div>

          {/* Availability */}
          <div className="pt-6 border-t border-border/40">
            <div className="flex items-center gap-3 text-sm text-muted-foreground font-medium">
              <div className="w-3 h-3 bg-destructive rounded-full shadow-sm"></div>
              <span>Low Stock</span>
            </div>
            <div className="flex items-center gap-3 text-sm text-muted-foreground mt-3 font-medium">
              <div className="w-3 h-3 bg-accent rounded-full shadow-sm"></div>
              <span>New Arrival</span>
            </div>
          </div>
        </aside>

        {/* Product Grid */}
        <div className="flex-1">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProducts.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                className="group bg-white rounded-xl overflow-hidden shadow-sm border border-border/30 hover:shadow-xl transition-all duration-300 flex flex-col"
              >
                <Link to={`/product/${product.id}`} className="block relative overflow-hidden bg-white min-h-[288px] flex items-center justify-center p-6">
                  {product.images.length > 0 ? (
                    <img
                      src={product.images[0]}
                      alt={product.name}
                      className="w-full h-64 object-contain group-hover:scale-110 transition-transform duration-500 ease-out"
                    />
                  ) : (
                    <div className="flex flex-col items-center justify-center p-8 text-center">
                      <p className="font-black text-2xl text-muted-foreground/30 uppercase tracking-widest">
                        Coming Soon
                      </p>
                    </div>
                  )}
                  {product.isNew && (
                    <span className="absolute top-4 right-4 bg-accent text-primary px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider shadow-sm">
                      NEW
                    </span>
                  )}
                  {product.stock <= 5 && product.stock > 0 && (
                    <span className="absolute top-4 left-4 bg-destructive text-destructive-foreground px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider shadow-sm">
                      Only {product.stock} left
                    </span>
                  )}
                </Link>
                <div className="p-5 flex flex-col flex-1 border-t border-border/10 bg-muted/10">
                  <h3 className="font-bold text-lg mb-2 leading-tight line-clamp-2">{product.name}</h3>
                  <p className="text-muted-foreground text-xs mb-3 uppercase tracking-wider font-semibold">
                    {product.category}
                  </p>
                  <div className="flex items-center gap-2 mb-4">
                    <span className="text-sm bg-muted text-muted-foreground px-2 py-1 rounded">
                      {product.colors.join(", ")}
                    </span>
                  </div>
                  <div className="mt-auto">
                    <div className="flex flex-col gap-3">
                      <span className="text-2xl font-black text-primary">
                        ₦{product.price.toLocaleString()}
                      </span>
                      <button
                        onClick={() => handleWhatsAppOrder(product.name)}
                        className="w-full bg-[#25D366] text-white px-4 py-3 rounded-lg hover:bg-[#128C7E] transition-colors font-bold uppercase tracking-widest text-sm text-center shadow-sm"
                      >
                        Order on WhatsApp
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {filteredProducts.length === 0 && (
            <div className="text-center py-20 bg-white rounded-xl border border-border/20 shadow-sm">
              <p className="text-muted-foreground text-lg mb-4">No products found in this category.</p>
              <button
                onClick={() => {
                  setSelectedCategory("all");
                  setSortBy("newest");
                }}
                className="inline-flex items-center justify-center bg-primary text-primary-foreground px-6 py-3 rounded-lg font-bold hover:bg-accent hover:text-primary transition-colors"
              >
                Clear Filters
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
