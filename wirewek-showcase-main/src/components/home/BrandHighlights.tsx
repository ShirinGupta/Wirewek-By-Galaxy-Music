import { motion } from "framer-motion";
import { Shield, Award, Truck, Headphones } from "lucide-react";

const highlights = [
  {
    icon: Shield,
    title: "Quality Assured",
    description: "Every product goes through rigorous quality checks before reaching you.",
  },
  {
    icon: Award,
    title: "Premium Selection",
    description: "Curated collection of professional-grade musical equipment.",
  },
  {
    icon: Truck,
    title: "Pan-India Delivery",
    description: "We deliver to all major cities and towns across India.",
  },
  {
    icon: Headphones,
    title: "Expert Support",
    description: "Our team of musicians is ready to help you find the perfect gear.",
  },
];

const BrandHighlights = () => {
  return (
    <section className="py-16 lg:py-20 bg-background border-y border-border">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {highlights.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="text-center group"
            >
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-primary/10 border border-primary/20 mb-4 group-hover:bg-primary/20 transition-colors">
                <item.icon className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BrandHighlights;
