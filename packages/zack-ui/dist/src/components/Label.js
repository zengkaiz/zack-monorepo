import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import * as React from "react";
import * as LabelPrimitive from "@radix-ui/react-label";
import { cn } from "../lib/utils";
/**
 * Label component built on Radix UI Label primitive
 */
const Label = React.forwardRef(({ className, required, children, ...props }, ref) => (_jsxs(LabelPrimitive.Root, { ref: ref, className: cn("text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70", className), ...props, children: [children, required && _jsx("span", { className: "text-red-500 ml-1", children: "*" })] })));
Label.displayName = LabelPrimitive.Root.displayName;
export { Label };
