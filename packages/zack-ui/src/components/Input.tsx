import * as React from "react";
import { cn } from "../lib/utils";

export interface InputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'> {
  /**
   * Input variant
   */
  variant?: 'default' | 'error' | 'success';
  /**
   * Input size
   */
  size?: 'sm' | 'md' | 'lg';
}

/**
 * Input component with Tailwind CSS styling
 */
const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, variant = 'default', size = 'md', type, ...props }, ref) => {
    const baseStyles = "flex w-full rounded-md border bg-white px-3 py-2 text-sm ring-offset-white file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-gray-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50";

    const variantStyles = {
      default: "border-gray-300 focus-visible:ring-blue-500",
      error: "border-red-500 focus-visible:ring-red-500 text-red-900",
      success: "border-green-500 focus-visible:ring-green-500 text-green-900",
    };

    const sizeStyles = {
      sm: "h-8 text-xs px-2",
      md: "h-10 text-sm px-3",
      lg: "h-12 text-base px-4",
    };

    return (
      <input
        type={type}
        className={cn(
          baseStyles,
          variantStyles[variant],
          sizeStyles[size],
          className
        )}
        ref={ref}
        {...props}
      />
    );
  }
);

Input.displayName = "Input";

export { Input };
