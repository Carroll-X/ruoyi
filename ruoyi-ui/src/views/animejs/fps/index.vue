<template>
  <div class="animejs-fps-container">
    <div class="page-header">
      <h2>FPS 帧率监控模块</h2>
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
            <el-tag size="mini" type="warning">帧率监控</el-tag>
          </div>
          <p class="desc">
            v4.x 内置 FPS 监控系统，提供实时帧率统计、
            自动降级策略（低帧率时降低动画复杂度）等能力。
          </p>
          <pre class="code-block"><code>// v4.x 概念用法
import { createFPS } from 'animejs';

const fps = createFPS({
  onUpdate: (info) => {
    console.log(`FPS: ${info.fps}, Frame: ${info.frameTime}ms`);
  },
  onLowFPS: (fps) => {
    // 当帧率低于阈值时自动降级
    console.warn(`Low FPS detected: ${fps}`);
  },
  threshold: 30,
  sampleSize: 30
});

fps.start();
fps.stop();
fps.getFPS();  // 当前帧率
fps.getAverageFPS();  // 平均帧率</code></pre>
        </el-card>

        <el-card shadow="hover" style="margin-top: 20px;">
          <div slot="header" class="card-header">
            <span>v3.x 替代方案</span>
            <el-tag size="mini" type="success">requestAnimationFrame</el-tag>
          </div>
          <p class="desc">
            v3.x 没有 FPS 监控 API，可以使用 <code>requestAnimationFrame</code>
            手动计算帧间隔和平均帧率。
          </p>
          <pre class="code-block"><code>// v3.x 替代：手动 FPS 监控
let lastTime = performance.now();
let frameCount = 0;
let fps = 0;
let frameTimes = [];

function loop(currentTime) {
  const delta = currentTime - lastTime;
  lastTime = currentTime;

  frameTimes.push(delta);
  if (frameTimes.length > 30) frameTimes.shift();

  const avg = frameTimes.reduce((a, b) => a + b, 0) / frameTimes.length;
  fps = Math.round(1000 / avg);

  if (fps < 30) {
    console.warn('Low FPS!');
  }

  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);</code></pre>
        </el-card>
      </el-col>

      <el-col :span="12">
        <el-card shadow="hover">
          <div slot="header" class="card-header">
            <span>v3.x 替代演示</span>
            <el-tag size="mini" type="info">实时 FPS</el-tag>
          </div>
          <div class="fps-display">
            <div class="fps-value" :class="{ low: fps < 30 }">{{ fps }}</div>
            <div class="fps-label">FPS</div>
            <div class="fps-avg">平均: {{ avgFps }}</div>
            <div class="fps-frame">帧耗时: {{ avgFrameTime.toFixed(1) }}ms</div>
          </div>
          <div class="fps-bar">
            <div class="bar-fill" :style="{ width: Math.min(fps / 60 * 100, 100) + '%' }"></div>
          </div>
          <div class="fps-status">
            <el-tag v-if="fps >= 50" type="success">流畅</el-tag>
            <el-tag v-else-if="fps >= 30" type="warning">一般</el-tag>
            <el-tag v-else type="danger">卡顿</el-tag>
          </div>
        </el-card>

        <el-card shadow="hover" style="margin-top: 20px;">
          <div slot="header" class="card-header">
            <span>压力测试</span>
            <el-tag size="mini" type="info">stress test</el-tag>
          </div>
          <p class="desc">增加动画数量以观察 FPS 变化：</p>
          <div class="demo-area">
            <div v-for="i in boxCount" :key="i" class="stress-box"></div>
          </div>
          <div class="demo-controls">
            <el-button size="mini" @click="changeCount(10)">+10</el-button>
            <el-button size="mini" @click="changeCount(30)">+30</el-button>
            <el-button size="mini" @click="changeCount(50)">+50</el-button>
            <el-button size="mini" type="danger" @click="changeCount(0)">清空</el-button>
          </div>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<script>
import { animate } from '@/utils/anime';

export default {
  name: 'AnimeJsFps',
  data() {
    return {
      fps: 60,
      avgFps: 60,
      avgFrameTime: 16.7,
      boxCount: 0,
      fpsTimer: null,
      frameTimes: [],
      lastTime: 0,
      rafId: null
    };
  },
  mounted() {
    this.startFpsMonitor();
  },
  beforeDestroy() {
    if (this.rafId) cancelAnimationFrame(this.rafId);
  },
  methods: {
    startFpsMonitor() {
      const tick = (now) => {
        if (this.lastTime) {
          const delta = now - this.lastTime;
          this.frameTimes.push(delta);
          if (this.frameTimes.length > 30) this.frameTimes.shift();

          const avg = this.frameTimes.reduce((a, b) => a + b, 0) / this.frameTimes.length;
          this.fps = Math.round(1000 / avg);
          this.avgFps = this.fps;
          this.avgFrameTime = avg;
        }
        this.lastTime = now;
        this.rafId = requestAnimationFrame(tick);
      };
      this.rafId = requestAnimationFrame(tick);
    },
    changeCount(n) {
      this.boxCount = n;
      this.$nextTick(() => {
        const boxes = document.querySelectorAll('.stress-box');
        animate(boxes, {
          scale: () => [0.5, 1],
          opacity: () => [0, 1],
          duration: 800,
          delay: (_, i) => i * 20,
          direction: 'alternate',
          loop: true
        });
      });
    }
  }
};
</script>

<style scoped>
.animejs-fps-container {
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

.fps-display {
  text-align: center;
  padding: 15px;
  background: linear-gradient(135deg, #f5f7fa 0%, #e4e7ed 100%);
  border-radius: 8px;
  margin-bottom: 12px;
}

.fps-value {
  font-size: 64px;
  font-weight: 800;
  color: #43e97b;
  line-height: 1;
  font-family: 'Courier New', monospace;
  transition: color 0.3s;
}

.fps-value.low {
  color: #f5576c;
}

.fps-label {
  font-size: 14px;
  color: #909399;
  margin-top: 4px;
}

.fps-avg {
  font-size: 13px;
  color: #606266;
  margin-top: 8px;
}

.fps-frame {
  font-size: 12px;
  color: #909399;
  font-family: Consolas, Monaco, monospace;
}

.fps-bar {
  height: 6px;
  background: #e4e7ed;
  border-radius: 3px;
  overflow: hidden;
  margin-bottom: 8px;
}

.bar-fill {
  height: 100%;
  background: linear-gradient(90deg, #f5576c, #43e97b);
  transition: width 0.2s ease;
}

.fps-status {
  text-align: center;
}

.demo-area {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  padding: 12px;
  background: linear-gradient(135deg, #f5f7fa 0%, #e4e7ed 100%);
  border-radius: 8px;
  margin-bottom: 12px;
  min-height: 80px;
  align-content: flex-start;
}

.stress-box {
  width: 24px;
  height: 24px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 6px;
}

.demo-controls {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}
</style>