import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { ComponentProps } from "react";
import { OpaqueColorValue, type StyleProp, type TextStyle } from "react-native";

/** Имя символа, поддерживаемое iOS-таблицей Material Icons. */
export type IconSymbolName = keyof typeof MAPPING;

/** Свойства iOS-значка Material Icons. */
export type IconSymbolProps = {
  /** Имя символа из поддерживаемого набора. */
  name: IconSymbolName;
  /** Размер значка в пикселях; по умолчанию 24. */
  size?: number;
  /** Цвет значка. */
  color: string | OpaqueColorValue;
  /** Дополнительный стиль текста значка. */
  style?: StyleProp<TextStyle>;
};

/** Соответствие семантических имён значков именам Material Icons для iOS. */
export const MAPPING = {
  calendar: "calendar-month",
  "event-note": "event-note",
  "notifications-none": "notifications-none",
  schedule: "schedule",
  add: "add",
  check: "check",
  close: "close",
  "chevron-left": "chevron-left",
  "chevron-right": "chevron-right",
  "lightbulb-outline": "lightbulb-outline",
  "more-horiz": "more-horiz",
} as const satisfies Record<string, ComponentProps<typeof MaterialIcons>["name"]>;

/**
 * Отображает интерфейсный символ Material Icons из поддерживаемого набора для iOS.
 * @returns Компонент MaterialIcons с соответствующим именем.
 */
export function IconSymbol({
  name,
  size = 24,
  color,
  style,
}: IconSymbolProps) {
  return <MaterialIcons color={color} size={size} name={MAPPING[name]} style={style} />;
}
