import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronRight } from "lucide-react";
import { Category } from "@/lib/data";

interface MegaMenuProps {
  categories: Category[];
}

const MegaMenu = ({ categories }: MegaMenuProps) => {
  const [activeCategory, setActiveCategory] = useState<Category | null>(categories[0] || null);

  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
      className="absolute left-0 right-0 bg-card border-b border-border shadow-2xl"
    >
      <div className="container mx-auto px-4">
        <div className="flex min-h-[400px]">
          {/* Category List */}
          <div className="w-64 border-r border-border py-6 pr-4">
            <h3 className="text-xs uppercase tracking-wider text-muted-foreground font-semibold mb-4 px-3">
              Categories
            </h3>
            <nav className="space-y-1">
              {categories.map((category) => (
                <button
                  key={category.id}
                  onMouseEnter={() => setActiveCategory(category)}
                  className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 ${
                    activeCategory?.id === category.id
                      ? "bg-primary/10 text-primary"
                      : "text-foreground/70 hover:bg-secondary hover:text-foreground"
                  }`}
                >
                  <span>{category.name}</span>
                  <ChevronRight className={`w-4 h-4 transition-transform duration-200 ${
                    activeCategory?.id === category.id ? "translate-x-1" : ""
                  }`} />
                </button>
              ))}
            </nav>
            
            <div className="mt-6 pt-6 border-t border-border px-3">
              <Link
                to="/products"
                className="text-primary text-sm font-medium hover:underline flex items-center gap-1"
              >
                View All Products
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Category Details Panel */}
          <div className="flex-1 py-6 pl-8">
            <AnimatePresence mode="wait">
              {activeCategory && (
                <motion.div
                  key={activeCategory.id}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.2 }}
                  className="h-full flex gap-8"
                >
                  {/* Subcategories */}
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-6">
                      <h2 className="text-xl font-semibold text-foreground">
                        {activeCategory.name}
                      </h2>
                      <span className="px-2 py-0.5 bg-primary/10 text-primary text-xs font-medium rounded-full">
                        {activeCategory.subcategories.length} types
                      </span>
                    </div>
                    <p className="text-muted-foreground text-sm mb-6 max-w-md">
                      {activeCategory.description}
                    </p>
                    
                    <div className="grid grid-cols-2 gap-x-8 gap-y-2">
                      {activeCategory.subcategories.map((sub) => (
                        <Link
                          key={sub.id}
                          to={`/products?category=${activeCategory.slug}&sub=${sub.slug}`}
                          className="py-2 text-sm text-foreground/70 hover:text-primary transition-colors flex items-center gap-2 group"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-primary/40 group-hover:bg-primary transition-colors" />
                          {sub.name}
                        </Link>
                      ))}
                    </div>

                    <Link
                      to={`/products?category=${activeCategory.slug}`}
                      className="inline-flex items-center gap-2 mt-8 text-primary font-medium text-sm hover:gap-3 transition-all"
                    >
                      Browse all {activeCategory.name}
                      <ChevronRight className="w-4 h-4" />
                    </Link>
                  </div>

                  {/* Category Image */}
                  <div className="w-72 relative">
                    <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent z-10 rounded-xl" />
                    <img
                      src={activeCategory.image}
                      alt={activeCategory.name}
                      className="w-full h-full object-cover rounded-xl"
                    />
                    <div className="absolute bottom-4 left-4 right-4 z-20">
                      <span className="text-xs uppercase tracking-wider text-primary font-semibold">
                        Featured
                      </span>
                      <h3 className="text-lg font-semibold text-foreground mt-1">
                        {activeCategory.name}
                      </h3>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default MegaMenu;
