import { Platform } from "react-native";

import themeConfig from "@/theme.config";

/**
 * Поддерживаемая цветовая схема приложения: светлая или тёмная.
 */
export type ColorScheme = "light" | "dark";

/**
 * Набор исходных цветовых токенов темы с вариантами для светлого и тёмного режимов.
 */
export const ThemeColors = themeConfig.themeColors;

/** Имя одного из цветовых токенов, заданных в конфигурации темы. */
export type ThemeColorName = keyof typeof ThemeColors;
/** Набор цветовых токенов, разделённый на светлую и тёмную схемы. */
export type SchemePalette = Record<ColorScheme, Record<ThemeColorName, string>>;
/** Цветовые токены палитры для одной выбранной схемы. */
export type SchemePaletteItem = SchemePalette[ColorScheme];

function buildSchemePalette(colors: typeof ThemeColors): SchemePalette {
  const palette: SchemePalette = {
    light: {} as SchemePalette["light"],
    dark: {} as SchemePalette["dark"],
  };

  (Object.keys(colors) as ThemeColorName[]).forEach((name) => {
    const swatch = colors[name];
    palette.light[name] = swatch.light;
    palette.dark[name] = swatch.dark;
  });

  return palette;
}

/**
 * Палитры цветовых токенов, сгруппированные по цветовой схеме.
 */
export const SchemeColors = buildSchemePalette(ThemeColors);

/** Полная палитра цветов для отрисовки интерфейса в одной схеме. */
export type RuntimePalette = SchemePaletteItem & {
  text: string;
  background: string;
  tint: string;
  icon: string;
  tabIconDefault: string;
  tabIconSelected: string;
  border: string;
};

function buildRuntimePalette(scheme: ColorScheme): RuntimePalette {
  const base = SchemeColors[scheme];
  return {
    ...base,
    text: base.foreground,
    background: base.background,
    tint: base.primary,
    icon: base.muted,
    tabIconDefault: base.muted,
    tabIconSelected: base.primary,
    border: base.border,
  };
}

/**
 * Палитры темы с дополнительными семантическими цветами интерфейса.
 */
export const Colors = {
  light: buildRuntimePalette("light"),
  dark: buildRuntimePalette("dark"),
} satisfies Record<ColorScheme, RuntimePalette>;

/**
 * Тип палитры интерфейса для одной из поддерживаемых цветовых схем.
 */
export type ThemeColorPalette = (typeof Colors)[ColorScheme];

/**
 * Семейства шрифтов, выбранные для платформы выполнения.
 */
export const Fonts = Platform.select({
  ios: {
    /** iOS `UIFontDescriptorSystemDesignDefault` */
    sans: "system-ui",
    /** iOS `UIFontDescriptorSystemDesignSerif` */
    serif: "ui-serif",
    /** iOS `UIFontDescriptorSystemDesignRounded` */
    rounded: "ui-rounded",
    /** iOS `UIFontDescriptorSystemDesignMonospaced` */
    mono: "ui-monospace",
  },
  default: {
    sans: "normal",
    serif: "serif",
    rounded: "normal",
    mono: "monospace",
  },
  web: {
    sans: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
    serif: "Georgia, 'Times New Roman', serif",
    rounded: "'SF Pro Rounded', 'Hiragino Maru Gothic ProN', Meiryo, 'MS PGothic', sans-serif",
    mono: "SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace",
  },
});
