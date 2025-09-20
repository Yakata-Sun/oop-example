import SliderMain from './modules/slider/slider-main.js';
import SliderMini from './modules/slider/slider-mini.js';
import VideoPlayer from './modules/videoplayer.js';

window.addEventListener('DOMContentLoaded', () => {
  const slider = new SliderMain({container: '.page', btns: '.next'});
  slider.render();

  const sliderMin = new SliderMini({
    container: '.showup__content-slider', 
    prev: '.showup__prev', 
    next: '.showup__next'
  });
  sliderMin.init();

  const player = new VideoPlayer('.showup .play', '.overlay');
  player.init();
});

