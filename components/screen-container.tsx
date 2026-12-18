import { View, type ViewProps } from "react-native";
import { SafeAreaView, type Edge } from "react-native-safe-area-context";

import { cn } from "@/lib/utils";

/** Свойства контейнера экрана с поддержкой безопасных областей. */
export interface ScreenContainerProps extends ViewProps {
  /**
   * Границы безопасной области; по умолчанию `top`, `left`, `right`. Нижняя граница обычно обрабатывается панелью вкладок.
   */
  edges?: Edge[];
  /**
   * Классы NativeWind/Tailwind для области содержимого.
   */
  className?: string;
  /**
   * Дополнительные классы внешнего контейнера (слоя фона).
   */
  containerClassName?: string;
  /**
   * Дополнительные классы `SafeAreaView` (слоя содержимого).
   */
  safeAreaClassName?: string;
}

/**
 * Контейнер экрана, который заполняет фон и размещает содержимое в безопасной области.
 * @returns Контейнер с фоновым слоем и областью безопасного содержимого.
 */
export function ScreenContainer({
  children,
  edges = ["top", "left", "right"],
  className,
  containerClassName,
  safeAreaClassName,
  style,
  ...props
}: ScreenContainerProps) {
  return (
    <View
      className={cn(
        "flex-1",
        "bg-background",
        containerClassName
      )}
      {...props}
    >
      <SafeAreaView
        edges={edges}
        className={cn("flex-1", safeAreaClassName)}
        style={style}
      >
        <View className={cn("flex-1", className)}>{children}</View>
      </SafeAreaView>
    </View>
  );
}
