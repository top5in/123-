/** Настраивает NativeWind для `Pressable`, отключая преобразование `className`, мешающее обработчику нажатия. */
// NativeWind + Pressable: className can swallow onPress. Disable className mapping globally.
import { Pressable } from "react-native";
import { remapProps } from "nativewind";

remapProps(Pressable, { className: false });
