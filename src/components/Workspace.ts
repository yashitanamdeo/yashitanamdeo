import { SvgElement } from "../core/Element";
import CoffeeSteam from "./CoffeeSteam";
import Dock from "./Dock";
import Headphones from "./Headphones";
import Keyboard from "./Keyboard";
import LampGlow from "./LampGlow";
import Laptop from "./Laptop";
import Phone from "./Phone";
import Rain from "./Rain";
import Stars from "./Stars";
import WindowView from "./Window";

export default class Workspace implements SvgElement {
  constructor(private theme: "dark" | "light") {}

  render() {
    return `
      ${new LampGlow().render()}
      ${new WindowView().render()}
      ${new Stars().render()}
      ${new Rain().render()}
      ${new Laptop(this.theme).render()}
      ${new Keyboard().render()}
      ${new Headphones().render()}
      ${new Phone().render()}
      ${new CoffeeSteam().render()}
      ${new Dock().render()}
    `;
  }
}
