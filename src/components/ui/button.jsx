import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva } from "class-variance-authority";
import { cn } from "@/lib/utils";
const buttonVariants = cva("inline-flex items-center justify-center rounded-full border text-[.95rem] font-medium cursor-pointer transition-all duration-[350ms]", {
    variants: {
        variant: {
            default: "bg-tq text-[#021311] border-tq font-semibold hover:shadow-[0_0_40px_var(--glow),0_0_0_6px_rgba(0,229,204,.12)]",
            ghost: "bg-transparent text-white border-line hover:border-tq hover:text-tq",
            outline: "bg-transparent text-tq border-tq hover:bg-tq hover:text-[#021311]",
            social: "border-line bg-white/[.03] text-[#cfd6dc] hover:-translate-y-0.5 hover:border-tq/60 hover:bg-tq/10 hover:text-tq hover:shadow-[0_8px_24px_-8px_var(--glow)]",
        },
        size: {
            default: "px-7 py-3.5",
            sm: "px-5 py-2.5",
            icon: "h-11 w-11 p-0",
        },
    },
    defaultVariants: { variant: "default", size: "default" },
});
const Button = React.forwardRef(({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return <Comp ref={ref} className={cn(buttonVariants({ variant, size }), className)} {...props}/>;
});
Button.displayName = "Button";
export { Button, buttonVariants };
