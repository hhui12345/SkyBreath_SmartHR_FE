"use client";

import { cn } from "@/lib/utils";

export function ProgressBar({ currentStep, totalSteps }) {
    return (
        <div className="w-full space-y-3">
            <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-slate-700">
                    Bước {currentStep} của {totalSteps}
                </p>
                <p className="text-sm text-slate-500">
                    {Math.round((currentStep / totalSteps) * 100)}%
                </p>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
                <div
                    className={cn(
                        "h-full transition-all duration-300 bg-indigo-500 rounded-full",
                    )}
                    style={{ width: `${(currentStep / totalSteps) * 100}%` }}
                />
            </div>
        </div>
    );
}
