import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg text-sm font-medium ring-offset-background transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-primary/90 shadow-lg hover:shadow-xl",
        destructive: "bg-destructive text-destructive-foreground hover:bg-destructive/90",
        outline: "border border-input bg-background hover:bg-accent hover:text-accent-foreground",
        secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80",
        ghost: "hover:bg-accent hover:text-accent-foreground",
        link: "text-primary underline-offset-4 hover:underline",
        gold: "bg-gradient-to-r from-primary to-[hsl(35,80%,45%)] text-primary-foreground font-semibold hover:shadow-[0_0_30px_hsl(43,74%,49%,0.4)] hover:scale-[1.02] active:scale-[0.98]",
        "gold-outline": "border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground font-semibold",
        hero: "bg-gradient-to-r from-primary via-[hsl(43,80%,60%)] to-primary text-primary-foreground font-bold text-base px-8 py-6 hover:shadow-[0_0_40px_hsl(43,74%,49%,0.5)] hover:scale-[1.03] active:scale-[0.98]",
        "hero-outline": "border-2 border-foreground/20 text-foreground bg-transparent hover:bg-foreground/5 font-semibold text-base px-8 py-6 backdrop-blur-sm",
        whatsapp: "bg-[hsl(142,70%,45%)] text-white hover:bg-[hsl(142,70%,40%)] font-semibold hover:shadow-[0_0_20px_hsl(142,70%,45%,0.4)]",
        email: "bg-secondary text-secondary-foreground border border-border hover:bg-secondary/80 font-medium",
      },
      size: {
        default: "h-10 px-4 py-2",
        sm: "h-9 rounded-md px-3",
        lg: "h-11 rounded-lg px-8",
        xl: "h-14 rounded-xl px-10 text-base",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return <Comp className={cn(buttonVariants({ variant, size, className }))} ref={ref} {...props} />;
  },
);
Button.displayName = "Button";

export { Button, buttonVariants };
