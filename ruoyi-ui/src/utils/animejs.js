/**
 * Anime.js v4.5.0 导出封装
 * 用于解决 ESM 模块在 Vue 2 项目中的兼容性问题
 *
 * 使用方式：
 * import { createTimer, animate, stagger, utils } from 'animejs'
 */

// 从 animejs 包导入
const anime = require('animejs')

// 导出默认对象
export default anime

// 命名导出所有核心 API
export const animate = anime.animate
export const createTimer = anime.createTimer
export const createTimeline = anime.createTimeline
export const createAnimatable = anime.createAnimatable
export const createDraggable = anime.createDraggable
export const createLayout = anime.createLayout
export const createScope = anime.createScope
export const createSpring = anime.createSpring

// 引擎
export const engine = anime.engine

// 工具函数
export const utils = anime.utils

// WAAPI
export const waapi = anime.waapi

// 交错延迟
export const stagger = anime.stagger

// 文本分割
export const splitText = anime.splitText

// 缓动
export const easings = anime.easings

// SVG
export const svg = anime.svg

// Text
export const text = anime.text

// 滚动事件
export const onScroll = anime.onScroll

// 全局配置
export const globals = anime.globals

// 缓动函数
export const cubicBezier = anime.cubicBezier
export const steps = anime.steps
export const linear = anime.linear
export const irregular = anime.irregular
export const spring = anime.spring

// 工具函数（直接导出）
export const clamp = anime.clamp
export const lerp = anime.lerp
export const wrap = anime.wrap
export const snap = anime.snap
export const round = anime.round
export const mapRange = anime.mapRange
export const degToRad = anime.degToRad
export const radToDeg = anime.radToDeg
export const random = anime.random
export const randomPick = anime.randomPick
export const shuffle = anime.shuffle
export const get = anime.get
export const set = anime.set

// 适配器（注册自定义适配器）
// 注意：animejs UMD 版本没有直接导出 registerAdapter
// 如果需要使用适配器，请参考官方文档实现
export const registerAdapter = function() {
  console.warn('registerAdapter is not available in the UMD build. Please use the ESM build or implement custom adapters manually.')
  return {
    registerTargetAdapter: () => {},
    registerProperty: () => {}
  }
}