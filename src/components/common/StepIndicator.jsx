"use client";

import { cn } from "@/lib/utils";
import { Check } from "lucide-react";

export function StepIndicator({ steps, currentStep }) {
    return (
        <div className="space-y-4">
            {steps.map((step, index) => {
                const stepNumber = index + 1;
                const isActive = stepNumber === currentStep;
                const isCompleted = stepNumber < currentStep;

                return (
                    <div key={step.id} className="flex items-start gap-4">
                        <div className="flex flex-col items-center">
                            <div
                                className={cn(
                                    "flex h-10 w-10 items-center justify-center rounded-full border-2 font-semibold transition-all",
                                    isCompleted
                                        ? "border-indigo-500 bg-indigo-500 text-white"
                                        : isActive
                                            ? "border-indigo-500 bg-white text-indigo-500"
                                            : "border-slate-200 bg-white text-slate-400"
                                )}
                            >
                                {isCompleted ? (
                                    <Check className="h-5 w-5" />
                                ) : (
                                    stepNumber
                                )}
                            </div>
                            {index < steps.length - 1 && (
                                <div
                                    className={cn(
                                        "mt-2 h-12 w-0.5 transition-colors",
                                        isCompleted ? "bg-indigo-500" : "bg-slate-200"
                                    )}
                                />
                            )}
                        </div>
                        <div className="flex-1 pt-2">
                            <h3
                                className={cn(
                                    "font-medium text-sm transition-colors",
                                    isActive
                                        ? "text-slate-900"
                                        : isCompleted
                                            ? "text-indigo-600"
                                            : "text-slate-500"
                                )}
                            >
                                {step.title}
                            </h3>
                            <p className="text-xs text-slate-400 mt-0.5">
                                {step.description}
                            </p>
                        </div>
                    </div>
                );
            })}
        </div>
    );
}
