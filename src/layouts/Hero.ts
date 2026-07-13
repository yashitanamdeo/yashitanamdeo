import { Canvas } from "../core/Canvas";
import { DesktopHero } from "../components/desktop/DesktopHero";

export function Hero(theme: "dark" | "light") {
  return DesktopHero(theme);
}
