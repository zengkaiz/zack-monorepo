import * as React from "react";
import * as LabelPrimitive from "@radix-ui/react-label";
export interface LabelProps extends React.ComponentPropsWithoutRef<typeof LabelPrimitive.Root> {
    /**
     * Is the label required?
     */
    required?: boolean;
}
/**
 * Label component built on Radix UI Label primitive
 */
declare const Label: React.ForwardRefExoticComponent<LabelProps & React.RefAttributes<HTMLLabelElement>>;
export { Label };
//# sourceMappingURL=Label.d.ts.map