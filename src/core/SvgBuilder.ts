export default class SvgBuilder {
  private elements: string[] = [];

  add(svg: string) {
    this.elements.push(svg);
    return this;
  }

  build() {
    return this.elements.join("\n");
  }
}
