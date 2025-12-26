import * as React from "react";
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
declare const Input: React.ForwardRefExoticComponent<InputProps & React.RefAttributes<HTMLInputElement>>;
export { Input };
//# sourceMappingURL=Input.d.ts.map