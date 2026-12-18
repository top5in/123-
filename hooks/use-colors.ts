/**
 * Возвращает палитру цветов интерфейса: основные цвета фона, текста, границ и поверхностей.
 * @returns Объект с цветами интерфейса для повторного использования в компонентах.
 */
export function useColors() {
  return {
    primary: "#A3E635",
    background: "#111111",
    border: "#27272A",
    foreground: "#F4F4F5",
    muted: "#A1A1AA",
    surface: "#18181B",
    icon: "#A1A1AA",
  };
}
