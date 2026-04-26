import { ButtonHTMLAttributes, forwardRef } from "react";
import { motion } from "motion/react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost";
  fullWidth?: boolean;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ children, variant = "primary", fullWidth = false, className = "", ...props }, ref) => {
    let baseStyle = "px-6 py-4 rounded-2xl font-semibold transition-all duration-200 flex items-center justify-center space-x-2 ";
    
    if (variant === "primary") {
      baseStyle += "bg-[#E53935] text-white hover:bg-red-700 active:bg-red-800 shadow-md";
    } else if (variant === "secondary") {
      baseStyle += "bg-gray-100 text-gray-800 hover:bg-gray-200 active:bg-gray-300";
    } else if (variant === "outline") {
      baseStyle += "border-2 border-gray-200 text-gray-700 hover:border-gray-300 bg-white";
    } else if (variant === "ghost") {
      baseStyle += "text-gray-600 hover:bg-gray-100 active:bg-gray-200";
    }

    if (fullWidth) {
      baseStyle += " w-full";
    }

    return (
      <motion.button
        whileTap={{ scale: 0.98 }}
        ref={ref}
        className={`${baseStyle} ${className}`}
        {...props}
      >
        {children}
      </motion.button>
    );
  }
);
Button.displayName = "Button";
