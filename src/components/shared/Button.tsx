import * as React from "react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

export interface ButtonProps
    extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: "primary" | "secondary" | "outline" | "ghost" | "destructive";
    size?: "sm" | "md" | "lg" | "icon";
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
    ({ className, variant = "primary", size = "md", ...props }, ref) => {
        return (
            <button
                ref={ref}
                className={cn(
                    "inline-flex items-center justify-center whitespace-nowrap rounded-xl text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 active:scale-95 duration-200",
                    {
                        "bg-indigo-600 text-white hover:bg-indigo-700 shadow-lg shadow-indigo-200":
                            variant === "primary",
                        "bg-white text-slate-900 hover:bg-slate-50 border border-slate-200 shadow-sm":
                            variant === "secondary",
                        "border border-slate-200 bg-transparent hover:bg-slate-100 text-slate-900":
                            variant === "outline",
                        "hover:bg-slate-100 text-slate-700": variant === "ghost",
                        "bg-red-500 text-white hover:bg-red-600 shadow-lg shadow-red-200":
                            variant === "destructive",
                        "h-9 px-3": size === "sm",
                        "h-11 px-8 py-2": size === "md",
                        "h-14 px-10 text-lg": size === "lg",
                        "h-10 w-10": size === "icon",
                    },
                    className
                )}
                {...props}
            />
        );
    }
);
Button.displayName = "Button";

export { Button, cn };
