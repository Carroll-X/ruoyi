<template>
  <div class="animejs-svg-container">
    <div class="page-header">
      <h2>SVG 动画模块</h2>
      <el-tag type="warning">v4.x 功能</el-tag>
    </div>
    <el-alert type="info" show-icon :closable="false">
      此功能需要 animejs v4.x 版本，当前项目使用 v3.x。以下展示 API 用法概念和基础替代方案。
    </el-alert>

    <el-row :gutter="20">
      <el-col :span="12">
        <el-card shadow="hover">
          <div slot="header" class="card-header">
            <span>v4.x API 概念</span>
            <el-tag size="mini" type="warning">SVG 专用属性</el-tag>
          </div>
          <p class="desc">
            v4.x 新增了针对 SVG 的 <code>createStroke()</code>、路径运动等便捷功能，
            内置 stroke-dasharray、viewBox 等动画属性。
          </p>
          <pre class="code-block"><code>// v4.x 概念用法
import { createStroke, createMotionPath } from 'animejs';

// 路径描边动画
createStroke('#path', {
  strokeDasharray: [0, 100],
  duration: 2000,
  ease: 'inOutSine'
});

// 沿路径运动
const path = document.querySelector('#motionPath');
const cube = document.querySelector('#cube');
createMotionPath(cube, {
  path: path,
  start: 0,
  end: 1,
  rotate: true,
  duration: 3000
});

// SVG 属性动画
anime({
  targets: '#circle',
  r: [10, 50],
  cx: [100, 300],
  fill: ['#f00', '#0f0']
});</code></pre>
        </el-card>

        <el-card shadow="hover" style="margin-top: 20px;">
          <div slot="header" class="card-header">
            <span>v3.x 替代方案</span>
            <el-tag size="mini" type="success">strokeDashoffset</el-tag>
          </div>
          <p class="desc">
            v3.x 支持对 stroke-dashoffset、SVG 属性（r、cx、fill 等）进行动画，
            通过 <code>strokeDashoffset</code> 实现描边动画。
          </p>
          <pre class="code-block"><code>// v3.x 替代：SVG 描边
const path = document.querySelector('#myPath');
const length = path.getTotalLength();
path.style.strokeDasharray = length;
path.style.strokeDashoffset = length;

anime({
  targets: '#myPath',
  strokeDashoffset: [length, 0],
  duration: 3000,
  easing: 'easeInOutSine'
});

// v3.x 替代：SVG 属性
anime({
  targets: '#myCircle',
  attr: {
    r: 50,
    cx: 300,
    cy: 200
  },
  duration: 2000
});</code></pre>
        </el-card>
      </el-col>

      <el-col :span="12">
        <el-card shadow="hover">
          <div slot="header" class="card-header">
            <span>v3.x 替代演示 · SVG 描边</span>
            <el-tag size="mini" type="info">strokeDashoffset</el-tag>
          </div>
          <div class="demo-area">
            <svg viewBox="0 0 400 200" width="100%" height="200">
              <path
                ref="svgPath"
                d="M 50,150 C 50,50 150,50 200,100 C 250,150 350,50 350,150"
                fill="none"
                stroke="url(#gradient1)"
                stroke-width="4"
                stroke-linecap="round"
              />
              <defs>
                <linearGradient id="gradient1" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stop-color="#667eea" />
                  <stop offset="100%" stop-color="#764ba2" />
                </linearGradient>
              </defs>
            </svg>
          </div>
          <div class="demo-controls">
            <el-button size="small" type="primary" @click="animateStroke">播放</el-button>
            <el-button size="small" @click="resetStroke">重置</el-button>
          </div>
        </el-card>

        <el-card shadow="hover" style="margin-top: 20px;">
          <div slot="header" class="card-header">
            <span>v3.x 替代演示 · SVG 属性</span>
            <el-tag size="mini" type="info">attr 动画</el-tag>
          </div>
          <div class="demo-area">
            <svg viewBox="0 0 400 180" width="100%" height="180">
              <defs>
                <linearGradient id="gradient2" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stop-color="#43e97b" />
                  <stop offset="100%" stop-color="#38f9d7" />
                </linearGradient>
              </defs>
              <circle
                ref="svgCircle"
                cx="100"
                cy="90"
                r="30"
                fill="url(#gradient2)"
              />
            </svg>
          </div>
          <div class="demo-controls">
            <el-button size="small" type="success" @click="animateCircle">变形</el-button>
            <el-button size="small" @click="resetCircle">重置</el-button>
          </div>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<script>
import { animate } from '@/utils/anime';

export default {
  name: 'AnimeJsSvg',
  mounted() {
    this.initStroke();
    this.initCircle();
  },
  methods: {
    initStroke() {
      const path = this.$refs.svgPath;
      if (!path) return;
      const length = path.getTotalLength();
      path.setAttribute('stroke-dasharray', length);
      path.setAttribute('stroke-dashoffset', length);
    },
    animateStroke() {
      const path = this.$refs.svgPath;
      if (!path) return;
      const length = path.getTotalLength();
      animate(path, {
        strokeDashoffset: [length, 0],
        duration: 2500,
        easing: 'easeInOutSine'
      });
    },
    resetStroke() {
      this.initStroke();
    },
    initCircle() {
      const circle = this.$refs.svgCircle;
      if (!circle) return;
      circle.setAttribute('cx', 100);
      circle.setAttribute('cy', 90);
      circle.setAttribute('r', 30);
    },
    animateCircle() {
      const circle = this.$refs.svgCircle;
      if (!circle) return;
      animate(circle, {
        attr: {
          cx: 300,
          cy: 90,
          r: 20
        },
        duration: 2000,
        easing: 'easeInOutSine'
      });
    },
    resetCircle() {
      this.initCircle();
    }
  }
};
</script>

<style scoped>
.animejs-svg-container {
  padding: 20px;
}

.page-header {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 16px;
}

.page-header h2 {
  margin: 0;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.desc {
  color: #606266;
  line-height: 1.7;
  font-size: 13px;
}

.code-block {
  background: #282c34;
  color: #abb2bf;
  padding: 14px 16px;
  border-radius: 8px;
  font-family: Consolas, Monaco, monospace;
  font-size: 12px;
  line-height: 1.6;
  overflow-x: auto;
  margin: 12px 0 0;
  white-space: pre-wrap;
}

.code-block code {
  background: transparent;
  color: inherit;
  padding: 0;
}

.demo-area {
  background: linear-gradient(135deg, #f5f7fa 0%, #e4e7ed 100%);
  border-radius: 8px;
  padding: 10px;
  margin-bottom: 12px;
  overflow: hidden;
}

.demo-controls {
  display: flex;
  gap: 8px;
}
</style>