import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Объединяет имена CSS-классов с помощью `clsx` и `tailwind-merge`.
 * Combines class names using clsx and tailwind-merge.
 * This ensures Tailwind classes are properly merged without conflicts.
 *
 * Usage:
 * ```tsx
 * cn("px-4 py-2", isActive && "bg-primary", className)
 * ```

 * @returns Результат выполнения функции. */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
