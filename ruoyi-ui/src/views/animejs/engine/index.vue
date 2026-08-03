<template>
  <div class="animejs-engine-container">
    <div class="page-header">
      <h2>Engine 引擎控制模块</h2>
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
            <el-tag size="mini" type="warning">全局引擎控制</el-tag>
          </div>
          <p class="desc">
            v4.x 暴露了全局动画引擎，支持统一暂停/恢复/时间缩放、
            自定义时间源、帧率限制等高级控制。
          </p>
          <pre class="code-block"><code>// v4.x 概念用法
import { engine } from 'animejs';

// 全局控制
engine.pause();
engine.resume();
engine.speed = 0.5;  // 全局变速
engine.maxFrameDelta = 33;  // 限制帧间隔

// 自定义时间源
engine.setTimeSource(() => performance.now() / 1000);

// 时间缩放（用于 slow-motion）
engine.timeScale = 0.1;

// 回调
engine.onFrame((dt) => {
  console.log(`Delta: ${dt}ms, FPS: ${1000/dt}`);
});

// 渲染循环控制
engine.start();
engine.stop();
engine.tick(performance.now());</code></pre>
        </el-card>

        <el-card shadow="hover" style="margin-top: 20px;">
          <div slot="header" class="card-header">
            <span>v3.x 替代方案</span>
            <el-tag size="mini" type="success">分散控制</el-tag>
          </div>
          <p class="desc">
            v3.x 没有全局引擎 API，需要通过遍历所有动画实例
            分别调用 <code>pause()</code>/<code>play()</code> 等方法。
          </p>
          <pre class="code-block"><code>// v3.x 替代：全局控制
const allAnimations = [];

// 存储所有动画
const anim = anime({ targets: '.box', translateX: 100 });
allAnimations.push(anim);

// 全局暂停
function pauseAll() {
  allAnimations.forEach(a => a.pause());
}

// 全局恢复
function playAll() {
  allAnimations.forEach(a => a.play());
}

// 全局反向
function reverseAll() {
  allAnimations.forEach(a => a.reverse());
}

// 全局速度控制 (需要创建时保存引用)
anim.speed = 0.5;</code></pre>
        </el-card>
      </el-col>

      <el-col :span="12">
        <el-card shadow="hover">
          <div slot="header" class="card-header">
            <span>v3.x 替代演示 · 全局控制</span>
            <el-tag size="mini" type="info">分散实例控制</el-tag>
          </div>
          <div class="demo-area">
            <div
              v-for="i in 5"
              :key="i"
              class="engine-box"
              :refkey="'box' + i"
              :style="{ '--delay': (i - 1) * 80 + 'ms' }"
            >
              {{ i }}
            </div>
          </div>
          <div class="demo-controls">
            <el-button size="small" type="primary" @click="playAll">全部播放</el-button>
            <el-button size="small" @click="pauseAll">全部暂停</el-button>
            <el-button size="small" @click="reverseAll">全部反向</el-button>
          </div>
        </el-card>

        <el-card shadow="hover" style="margin-top: 20px;">
          <div slot="header" class="card-header">
            <span>时间缩放演示</span>
            <el-tag size="mini" type="info">speed control</el-tag>
          </div>
          <div class="demo-area">
            <div class="clock-box" ref="clockBox">
              <div class="clock-hand" ref="clockHand" :style="clockStyle"></div>
              <div class="clock-center"></div>
            </div>
          </div>
          <div class="demo-controls">
            <el-button size="mini" @click="setClockSpeed(0.3)">慢速</el-button>
            <el-button size="mini" @click="setClockSpeed(1)">正常</el-button>
            <el-button size="mini" @click="setClockSpeed(2)">快速</el-button>
          </div>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<script>
import { animate } from '@/utils/anime';

export default {
  name: 'AnimeJsEngine',
  data() {
    return {
      animations: [],
      clockStyle: {},
      clockSpeed: 1,
      clockAngle: 0,
      clockRaf: null
    };
  },
  mounted() {
    this.playAll();
    this.startClock();
  },
  beforeDestroy() {
    if (this.clockRaf) cancelAnimationFrame(this.clockRaf);
  },
  methods: {
    playAll() {
      this.animations.forEach(a => a && a.pause && a.pause());
      this.animations = [];
      const boxes = document.querySelectorAll('.engine-box');
      const anim = animate(boxes, {
        translateX: () => [0, 40],
        translateY: () => [0, -15],
        scale: () => [1, 1.1, 1],
        duration: 1500,
        delay: (_, i) => i * 80,
        direction: 'alternate',
        loop: true
      });
      this.animations.push(anim);
    },
    pauseAll() {
      this.animations.forEach(a => {
        if (a && a.pause) {
          if (a.paused) {
            a.play();
          } else {
            a.pause();
          }
        }
      });
    },
    reverseAll() {
      const boxes = document.querySelectorAll('.engine-box');
      animate(boxes, {
        translateX: () => [40, 0],
        translateY: () => [-15, 0],
        duration: 600,
        easing: 'easeOutBack'
      });
    },
    startClock() {
      const tick = () => {
        this.clockAngle += 0.5 * this.clockSpeed;
        this.clockStyle = {
          transform: `rotate(${this.clockAngle}deg)`
        };
        this.clockRaf = requestAnimationFrame(tick);
      };
      this.clockRaf = requestAnimationFrame(tick);
    },
    setClockSpeed(speed) {
      this.clockSpeed = speed;
    }
  }
};
</script>

<style scoped>
.animejs-engine-container {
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
  position: relative;
  height: 120px;
  background: linear-gradient(135deg, #f5f7fa 0%, #e4e7ed 100%);
  border-radius: 8px;
  margin-bottom: 12px;
  overflow: hidden;
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 0 20px;
}

.engine-box {
  width: 50px;
  height: 50px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  font-weight: bold;
  font-size: 16px;
}

.demo-controls {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}

.clock-box {
  position: relative;
  width: 120px;
  height: 120px;
  background: radial-gradient(circle, #fff 60%, #f093fb 100%);
  border-radius: 50%;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
}

.clock-hand {
  position: absolute;
  left: 50%;
  top: 50%;
  width: 3px;
  height: 50px;
  background: linear-gradient(to top, #303133, #f5576c);
  transform-origin: bottom center;
  transform: rotate(0deg);
  margin-left: -1.5px;
  margin-top: -50px;
  border-radius: 2px;
}

.clock-center {
  position: absolute;
  left: 50%;
  top: 50%;
  width: 10px;
  height: 10px;
  background: #303133;
  border-radius: 50%;
  transform: translate(-50%, -50%);
}
</style>