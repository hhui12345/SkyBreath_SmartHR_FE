"use client";

import { forwardRef } from "react";
import { cn } from "@/lib/utils";
import { Check } from "lucide-react";

export const Checkbox = forwardRef(function Checkbox(
    { className, ...props },
    ref
) {
    return (
        <label className="flex items-center gap-2 cursor-pointer">
            <input
                ref={ref}
                type="checkbox"
                className={cn(
                    "w-4 h-4 rounded border border-slate-300 bg-white cursor-pointer transition-colors appearance-none checked:bg-indigo-500 checked:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed",
                    className
                )}
                {...props}
            />
        </label>
    );
});
