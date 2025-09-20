// slider-mini.js
import Slider from './slider.js';

export default class SliderMini extends Slider {
  constructor({ container, prev, next } = {}) {
    super({ container, prev: prev, next: next, btns: null });
  }

  init() {
    console.log(this.prev, this.next, this.container);
  }
}