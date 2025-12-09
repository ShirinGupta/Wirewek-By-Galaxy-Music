import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone, Mail, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { categories } from "@/lib/data";
import MegaMenu from "./MegaMenu";

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeMegaMenu, setActiveMegaMenu] = useState<string | null>(null);

  return (
    <>
      {/* Top Bar */}
      <div className="bg-card border-b border-border/50">
        <div className="container mx-auto px-4 py-2 flex justify-between items-center text-sm">
          <span className="text-muted-foreground hidden sm:block">
            Powered by <span className="text-primary font-medium">The Galaxy Music</span>
          </span>
          <div className="flex items-center gap-4 text-muted-foreground">
            <a href="tel:+919876543210" className="flex items-center gap-1 hover:text-primary transition-colors">
              <Phone className="w-3 h-3" />
              <span className="hidden sm:inline">+91 98765 43210</span>
            </a>
            <a href="mailto:sales@wirewek.com" className="flex items-center gap-1 hover:text-primary transition-colors">
              <Mail className="w-3 h-3" />
              <span className="hidden sm:inline">sales@wirewek.com</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <header className="sticky top-0 z-50 bg-background/95 backdrop-blur-xl border-b border-border/50">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2 group">
              <img
                src="/placeholder.jpg"
                alt="Wirewek Logo"
                className="w-10 h-10 lg:w-12 lg:h-12 object-contain"
              />
              <span className="text-xl lg:text-2xl font-bold tracking-tight">
                Wire<span className="text-primary">wek</span>
              </span>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-1">
              <Link
                to="/"
                className="px-4 py-2 text-sm font-medium text-foreground/80 hover:text-primary transition-colors rounded-lg hover:bg-secondary/50"
              >
                Home
              </Link>
              
              {/* Categories Dropdown Trigger */}
              <div
                className="relative"
                onMouseEnter={() => setActiveMegaMenu("products")}
                onMouseLeave={() => setActiveMegaMenu(null)}
              >
                <Link
                  to="/products"
                  className="px-4 py-2 text-sm font-medium text-foreground/80 hover:text-primary transition-colors rounded-lg hover:bg-secondary/50 flex items-center gap-1"
                >
                  Products
                  <ChevronRight className={`w-4 h-4 transition-transform duration-200 ${activeMegaMenu === "products" ? "rotate-90" : ""}`} />
                </Link>
              </div>

              <Link
                to="/about"
                className="px-4 py-2 text-sm font-medium text-foreground/80 hover:text-primary transition-colors rounded-lg hover:bg-secondary/50"
              >
                About Us
              </Link>
              <Link
                to="/brand-story"
                className="px-4 py-2 text-sm font-medium text-foreground/80 hover:text-primary transition-colors rounded-lg hover:bg-secondary/50"
              >
                Brand Story
              </Link>
              <Link
                to="/contact"
                className="px-4 py-2 text-sm font-medium text-foreground/80 hover:text-primary transition-colors rounded-lg hover:bg-secondary/50"
              >
                Contact
              </Link>
            </nav>

            {/* CTA Buttons */}
            <div className="hidden lg:flex items-center gap-3">
              <Button variant="gold-outline" size="sm" asChild>
                <a href="https://wa.me/919876543210" target="_blank" rel="noopener noreferrer">
                  Get Quote
                </a>
              </Button>
            </div>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-lg hover:bg-secondary transition-colors"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mega Menu */}
        <div
          onMouseEnter={() => setActiveMegaMenu("products")}
          onMouseLeave={() => setActiveMegaMenu(null)}
        >
          <AnimatePresence>
            {activeMegaMenu === "products" && <MegaMenu categories={categories} />}
          </AnimatePresence>
        </div>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden fixed inset-x-0 top-[104px] z-40 bg-background border-b border-border overflow-hidden"
          >
            <div className="container mx-auto px-4 py-6 space-y-4">
              <Link
                to="/"
                onClick={() => setMobileMenuOpen(false)}
                className="block py-3 text-lg font-medium hover:text-primary transition-colors"
              >
                Home
              </Link>
              <Link
                to="/products"
                onClick={() => setMobileMenuOpen(false)}
                className="block py-3 text-lg font-medium hover:text-primary transition-colors"
              >
                Products
              </Link>
              <Link
                to="/about"
                onClick={() => setMobileMenuOpen(false)}
                className="block py-3 text-lg font-medium hover:text-primary transition-colors"
              >
                About Us
              </Link>
              <Link
                to="/brand-story"
                onClick={() => setMobileMenuOpen(false)}
                className="block py-3 text-lg font-medium hover:text-primary transition-colors"
              >
                Brand Story
              </Link>
              <Link
                to="/contact"
                onClick={() => setMobileMenuOpen(false)}
                className="block py-3 text-lg font-medium hover:text-primary transition-colors"
              >
                Contact
              </Link>
              
              <div className="pt-4 border-t border-border">
                <Button variant="gold" className="w-full" asChild>
                  <a href="https://wa.me/919876543210" target="_blank" rel="noopener noreferrer">
                    Get Quote on WhatsApp
                  </a>
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Header;
