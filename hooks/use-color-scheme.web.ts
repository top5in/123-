import { useEffect, useState } from "react";
import { useColorScheme as useRNColorScheme } from "react-native";

/**
 * Возвращает цветовую схему React Native с безопасным значением при статическом рендеринге.
 * До гидратации на клиенте возвращает светлую схему.
 * @returns Текущая цветовая схема либо `light` до завершения гидратации.
 */
export function useColorScheme() {
  const [hasHydrated, setHasHydrated] = useState(false);

  useEffect(() => {
    setHasHydrated(true);
  }, []);

  const colorScheme = useRNColorScheme();

  if (hasHydrated) {
    return colorScheme;
  }

  return "light";
}
