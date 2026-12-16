import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// Helper for conditional classes
export function conditionalClasses(...classes: (string | boolean | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}
