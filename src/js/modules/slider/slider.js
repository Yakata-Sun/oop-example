// slider.js
export default class Slider {
  constructor({ container = null, btns = null, next = null, prev = null } = {}) {
    this.container = container && typeof container === 'string'
      ? document.querySelector(container)
      : container;
    this.slides = this.container ? Array.from(this.container.children) : [];
    this.btns = btns ? document.querySelectorAll(btns) : [];
    this.next = next ? document.querySelector(next) : null;
    this.prev = prev ? document.querySelector(prev) : null;
    this.slideIndex = 1;
  }
}