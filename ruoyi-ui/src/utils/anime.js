/**
 * Anime.js v3.2.2 全局封装
 * v3.x 使用简单的 anime() 函数调用方式
 * 
 * 使用方式：
 * import anime, { animate, stagger } from '@/utils/anime';
 * 
 * anime({
 *   targets: '.box',
 *   translateX: 250,
 *   rotate: '1turn',
 *   duration: 1000,
 *   easing: 'easeInOutQuad',
 *   loop: true,
 *   direction: 'alternate'
 * });
 */

const anime = window.anime;

if (!anime) {
  console.error('[Anime.js] 未加载！请检查 CDN 脚本是否正确加载。');
}

// 主入口函数
export default anime;

// 为兼容 v4 的命名导出，提供包装函数
export function animate(targets, params) {
  if (!anime) return null;
  return anime({ targets, ...params });
}

// 时间线
export function createTimeline(params = {}) {
  if (!anime) return null;
  return anime.timeline(params);
}

// 计时器 - v3 没有 createTimer，使用 anime() 模拟
export function createTimer(params = {}) {
  if (!anime) return null;
  
  const timer = {
    _params: params,
    _running: false,
    _startTime: 0,
    _elapsed: 0,
    _rafId: null,
    _iteration: 0,
    
    play() {
      if (this._running) return;
      this._running = true;
      this._startTime = performance.now() - this._elapsed;
      this._tick();
      if (params.onBegin) params.onBegin(this);
    },
    
    pause() {
      this._running = false;
      if (this._rafId) {
        cancelAnimationFrame(this._rafId);
        this._rafId = null;
      }
      if (params.onPause) params.onPause(this);
    },
    
    restart() {
      this._elapsed = 0;
      this._iteration = 0;
      this.play();
    },
    
    reset() {
      this._running = false;
      this._elapsed = 0;
      this._iteration = 0;
      if (this._rafId) {
        cancelAnimationFrame(this._rafId);
        this._rafId = null;
      }
    },
    
    _tick() {
      if (!this._running) return;
      const now = performance.now();
      this._elapsed = now - this._startTime;
      this.currentTime = this._elapsed;
      this._currentIteration = this._iteration;
      
      if (params.onUpdate) params.onUpdate(this);
      
      const duration = params.duration || 1000;
      const loop = params.loop;
      
      if (this._elapsed >= duration) {
        this._iteration++;
        this._elapsed = 0;
        this._startTime = now;
        
        if (params.onLoop) params.onLoop(this);
        
        if (loop === false || (typeof loop === 'number' && this._iteration >= loop)) {
          this._running = false;
          if (params.onComplete) params.onComplete(this);
          return;
        }
      }
      
      this._rafId = requestAnimationFrame(() => this._tick());
    }
  };
  
  if (params.autoplay !== false) {
    setTimeout(() => timer.play(), params.delay || 0);
  }
  
  return timer;
}

// stagger 函数
export function stagger(value = 100, options = {}) {
  if (!anime) return 0;
  if (typeof anime.stagger === 'function') {
    return anime.stagger(value, options);
  }
  // Fallback: 返回一个函数
  return (i) => i * value;
}

// 工具函数
export const utils = {
  random: (min, max) => Math.random() * (max - min) + min,
  round: (val, decimals = 0) => {
    const p = Math.pow(10, decimals);
    return Math.round(val * p) / p;
  },
  clamp: (val, min, max) => Math.min(Math.max(val, min), max),
  wrap: (val, min, max) => {
    const range = max - min;
    return min + ((val - min) % range + range) % range;
  },
  snap: (val, grid) => Math.round(val / grid) * grid,
  mapRange: (val, inMin, inMax, outMin, outMax) => {
    return outMin + (outMax - outMin) * ((val - inMin) / (inMax - inMin));
  },
  lerp: (start, end, t) => start + (end - start) * t,
  degToRad: (deg) => deg * Math.PI / 180,
  radToDeg: (rad) => rad * 180 / Math.PI,
  get: (selector) => {
    if (typeof selector === 'string') {
      return document.querySelectorAll(selector);
    }
    return selector;
  }
};

// 缓动函数
export const easings = {
  linear: 'linear',
  easeInQuad: 'easeInQuad',
  easeOutQuad: 'easeOutQuad',
  easeInOutQuad: 'easeInOutQuad',
  easeInCubic: 'easeInCubic',
  easeOutCubic: 'easeOutCubic',
  easeInOutCubic: 'easeInOutCubic',
  easeInQuart: 'easeInQuart',
  easeOutQuart: 'easeOutQuart',
  easeInOutQuart: 'easeInOutQuart',
  easeInQuint: 'easeInQuint',
  easeOutQuint: 'easeOutQuint',
  easeInOutQuint: 'easeInOutQuint',
  easeInSine: 'easeInSine',
  easeOutSine: 'easeOutSine',
  easeInOutSine: 'easeInOutSine',
  easeInExpo: 'easeInExpo',
  easeOutExpo: 'easeOutExpo',
  easeInOutExpo: 'easeInOutExpo',
  easeInCirc: 'easeInCirc',
  easeOutCirc: 'easeOutCirc',
  easeInOutCirc: 'easeInOutCirc',
  easeInBack: 'easeInBack',
  easeOutBack: 'easeOutBack',
  easeInOutBack: 'easeInOutBack',
  easeInElastic: 'easeInElastic',
  easeOutElastic: 'easeOutElastic',
  easeInOutElastic: 'easeInOutElastic',
  easeInBounce: 'easeInBounce',
  easeOutBounce: 'easeOutBounce',
  easeInOutBounce: 'easeInOutBounce'
};

// 以下 API 在 v3 中不可用，返回 null
export const createAnimatable = null;
export const createDraggable = null;
export const createLayout = null;
export const createScope = null;
export const createSpring = null;
export const onScroll = null;
export const waapi = null;
export const svg = null;
export const morphTo = null;
export const createDrawable = null;
export const createMotionPath = null;
export const text = null;
export const splitText = null;
export const scrambleText = null;
export const engine = null;