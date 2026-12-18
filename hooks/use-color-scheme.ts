import { useThemeContext } from "@/lib/theme-provider";

/**
 * Возвращает текущую цветовую схему из контекста темы.
 * @returns Активная цветовая схема приложения.
 */
export function useColorScheme() {
  return useThemeContext().colorScheme;
}
