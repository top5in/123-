import { View, type ViewProps } from "react-native";

import { cn } from "@/lib/utils";

/** Свойства тематизированного контейнера на основе `View`. */
export interface ThemedViewProps extends ViewProps {
  /** Дополнительные классы NativeWind для контейнера. */
  className?: string;
}

/**
 * Отображает `View` с автоматически выбранным тематическим фоном.
 * @param className Дополнительные классы NativeWind.
 * @returns Элемент `View` с фоном темы.
 */
export function ThemedView({ className, ...otherProps }: ThemedViewProps) {
  return <View className={cn("bg-background", className)} {...otherProps} />;
}
