import { Link } from "react-router-dom";
import { MessageCircle, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Product } from "@/lib/data";

interface ProductCardProps {
  product: Product;
}

const ProductCard = ({ product }: ProductCardProps) => {
  const formattedPrice = new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(product.mrp);

  return (
    <div className="group bg-card rounded-2xl border border-border overflow-hidden hover:border-primary/30 transition-all duration-300 hover:shadow-[0_8px_30px_rgb(0,0,0,0.3)]">
      {/* Image */}
      <Link to={`/products/${product.slug}`} className="block relative aspect-[4/3] overflow-hidden">
        <img
          src={product.image}
          alt={product.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent opacity-60" />
        
        {/* Category Badge */}
        <div className="absolute top-3 left-3">
          <span className="px-2.5 py-1 text-xs font-medium bg-background/80 backdrop-blur-sm text-foreground rounded-full">
            {product.categoryName}
          </span>
        </div>
      </Link>

      {/* Content */}
      <div className="p-5">
        <Link to={`/products/${product.slug}`}>
          <h3 className="font-semibold text-foreground line-clamp-2 mb-2 group-hover:text-primary transition-colors">
            {product.title}
          </h3>
        </Link>
        
        <p className="text-sm text-muted-foreground line-clamp-2 mb-4">
          {product.shortDescription}
        </p>

        <div className="flex items-center justify-between mb-4">
          <div>
            <span className="text-xs text-muted-foreground">MRP</span>
            <div className="text-xl font-bold text-primary">{formattedPrice}</div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-2">
          <Button variant="whatsapp" size="sm" className="flex-1" asChild>
            <a href={product.whatsappLink} target="_blank" rel="noopener noreferrer">
              <MessageCircle className="w-4 h-4" />
              <span className="hidden sm:inline">WhatsApp</span>
            </a>
          </Button>
          <Button variant="email" size="sm" className="flex-1" asChild>
            <a href={product.emailLink}>
              <Mail className="w-4 h-4" />
              <span className="hidden sm:inline">Email</span>
            </a>
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
