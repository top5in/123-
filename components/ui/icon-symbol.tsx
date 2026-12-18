import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { SymbolWeight } from "expo-symbols";
import { OpaqueColorValue, type StyleProp, type TextStyle } from "react-native";

/** Имя символа, поддерживаемое таблицей сопоставления Material Icons. */
export type IconSymbolName = keyof typeof MAPPING;

/** Свойства значка Material Icons. */
export type IconSymbolProps = {
  /** Имя символа из поддерживаемого набора. */
  name: IconSymbolName;
  /** Размер значка в пикселях; по умолчанию 24. */
  size?: number;
  /** Цвет значка. */
  color: string | OpaqueColorValue;
  /** Дополнительные стили текста значка. */
  style?: StyleProp<TextStyle>;
  /** Совместимое с API свойство веса символа. */
  weight?: SymbolWeight;
};

/** Соответствие семантических имён значков именам Material Icons. */
export const MAPPING = {
  "house.fill": "home",
  "paperplane.fill": "send",
  "chevron.left.forwardslash.chevron.right": "code",
  "chevron.right": "chevron-right",
  calendar: "calendar-month",
  "event-note": "event-note",
  notifications: "notifications",
  "notifications-none": "notifications-none",
  schedule: "schedule",
  add: "add",
  check: "check",
  close: "close",
  "chevron-left": "chevron-left",
  "chevron-right": "chevron-right",
  "lightbulb-outline": "lightbulb-outline",
  "more-horiz": "more-horiz",
} as const;

/**
 * Отображает символ из общего набора Material Icons.
 * @returns Компонент MaterialIcons с соответствующим значком.
 */
export function IconSymbol({
  name,
  size = 24,
  color,
  style,
}: IconSymbolProps) {
  return <MaterialIcons color={color} size={size} name={MAPPING[name]} style={style} />;
}
