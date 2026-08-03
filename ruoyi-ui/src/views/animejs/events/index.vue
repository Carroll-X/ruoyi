<template>
  <div class="animejs-events-container">
    <div class="page-header">
      <h2>Events 事件模块</h2>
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
            <el-tag size="mini" type="warning">addEventListener()</el-tag>
          </div>
          <p class="desc">
            v4.x 在动画对象上增加了 <code>addEventListener()</code>，支持挂载/启动/更新/完成/取消等多种事件监听。
          </p>
          <pre class="code-block"><code>// v4.x 概念用法
import { createAnimatable, createTimeline } from 'animejs';

const animatable = createAnimatable('.box', { x: 0 });
animatable.addEventListener('enter', () => console.log('added'));
animatable.addEventListener('start', () => console.log('start'));
animatable.addEventListener('update', (e) => console.log(e.progress));
animatable.addEventListener('complete', () => console.log('done'));
animatable.addEventListener('cancel', () => console.log('cancelled'));

// 事件类型：
// mount, enter, start, update, complete, cancel, remove, leave

const tl = createTimeline();
tl.addEventListener('complete', () => console.log('timeline done'));</code></pre>
        </el-card>

        <el-card shadow="hover" style="margin-top: 20px;">
          <div slot="header" class="card-header">
            <span>v3.x 替代方案</span>
            <el-tag size="mini" type="success">回调 + 事件监听</el-tag>
          </div>
          <p class="desc">
            v3.x 通过回调函数和 JS 事件监听实现类似能力，
            如 <code>onBegin/onUpdate/onComplete</code>，以及手动 <code>addEventListener</code>。
          </p>
          <pre class="code-block"><code>// v3.x 替代：回调函数
const animation = anime({
  targets: '.box',
  translateX: 100,
  onBegin: () => console.log('start'),
  onUpdate: (anim) => console.log(anim.progress),
  onComplete: () => console.log('done')
});

// 通过 animation 对象控制
animation.play();
animation.pause();
animation.restart();
animation.reverse();

// 自定义事件
const el = document.querySelector('.box');
el.addEventListener('transitionend', () => console.log('transition done'));</code></pre>
        </el-card>
      </el-col>

      <el-col :span="12">
        <el-card shadow="hover">
          <div slot="header" class="card-header">
            <span>v3.x 替代演示</span>
            <el-tag size="mini" type="info">回调 + 事件监听</el-tag>
          </div>
          <div class="demo-area" ref="demoArea">
            <div
              class="event-box"
              ref="eventBox"
              :class="{ active: isActive, done: isDone }"
            >
              <i class="el-icon-star-on"></i>
            </div>
            <div class="event-badge" :class="{ visible: isActive }">
              <span v-if="!isDone">Animating...</span>
              <span v-else>✓ Done</span>
            </div>
          </div>
          <div class="demo-controls">
            <el-button size="small" type="primary" @click="playAnim" :disabled="isActive">播放</el-button>
            <el-button size="small" @click="cancelAnim" :disabled="!isActive">取消</el-button>
          </div>
          <div class="log-panel">
            <div v-for="(log, i) in logs" :key="i" :class="['log-item', log.type]">
              <span class="time">{{ log.time }}</span>
              <span class="msg">{{ log.msg }}</span>
            </div>
            <div v-if="logs.length === 0" class="log-empty">等待事件...</div>
          </div>
        </el-card>

        <el-card shadow="hover" style="margin-top: 20px;">
          <div slot="header" class="card-header">
            <span>transitionend 事件演示</span>
            <el-tag size="mini" type="info">DOM 事件</el-tag>
          </div>
          <div class="demo-area" ref="demoArea2">
            <div class="circle-box" :style="circleStyle" @transitionend="onTransitionEnd">
              {{ circleProgress }}%
            </div>
          </div>
          <div class="demo-controls">
            <el-button size="small" type="success" @click="playCircle">开始</el-button>
            <el-button size="small" @click="circleStyle = {}">重置</el-button>
          </div>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<script>
import { animate } from '@/utils/anime';

export default {
  name: 'AnimeJsEvents',
  data() {
    return {
      logs: [],
      isActive: false,
      isDone: false,
      currentAnim: null,
      circleStyle: {},
      circleProgress: 0
    };
  },
  methods: {
    log(msg, type = 'info') {
      const time = new Date().toLocaleTimeString('zh-CN', { hour12: false });
      this.logs.unshift({ time, msg, type });
      if (this.logs.length > 6) this.logs.pop();
    },
    playAnim() {
      this.isDone = false;
      this.isActive = true;
      this.log('▶ onBegin: 动画开始', 'begin');

      this.currentAnim = animate(this.$refs.eventBox, {
        translateX: () => [0, 80],
        rotate: () => [0, 360],
        scale: () => [1, 1.15, 1],
        duration: 1500,
        easeOutBack: false
      });

      const self = this;
      const start = Date.now();
      const onTick = () => {
        const elapsed = Date.now() - start;
        if (elapsed > 200 && elapsed < 260) self.log(`⚡ onUpdate: progress=${(elapsed / 1500 * 100).toFixed(0)}%`, 'update');
        if (elapsed > 700 && elapsed < 760) self.log(`⚡ onUpdate: progress=${(elapsed / 1500 * 100).toFixed(0)}%`, 'update');
      };
      const interval = setInterval(onTick, 250);

      setTimeout(() => {
        clearInterval(interval);
        self.isActive = false;
        self.isDone = true;
        self.log('✓ onComplete: 动画完成', 'complete');
      }, 1500);
    },
    cancelAnim() {
      this.isActive = false;
      this.isDone = false;
      this.log('✕ onCancel: 动画被取消', 'cancel');
      if (this.currentAnim) {
        this.currentAnim.pause();
      }
      animate(this.$refs.eventBox, {
        translateX: 0,
        rotate: 0,
        scale: 1,
        duration: 400
      });
    },
    playCircle() {
      this.circleProgress = 0;
      this.circleStyle = { width: '260px', height: '260px', borderRadius: '50%' };
      setTimeout(() => {
        this.circleStyle = {
          width: '180px',
          height: '180px',
          borderRadius: '50%',
          background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)'
        };
      }, 50);
    },
    onTransitionEnd(e) {
      if (e.propertyName === 'width') {
        this.circleProgress = 100;
      }
    }
  }
};
</script>

<style scoped>
.animejs-events-container {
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
  height: 140px;
  background: linear-gradient(135deg, #f5f7fa 0%, #e4e7ed 100%);
  border-radius: 8px;
  margin-bottom: 12px;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
}

.event-box {
  width: 60px;
  height: 60px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  font-size: 28px;
  transition: transform 0.2s ease;
}

.event-box.done {
  background: linear-gradient(135deg, #43e97b 0%, #38f9d7 100%);
}

.event-badge {
  position: absolute;
  top: 10px;
  right: 12px;
  padding: 4px 10px;
  background: rgba(0, 0, 0, 0.5);
  color: #fff;
  border-radius: 12px;
  font-size: 12px;
  opacity: 0;
  transition: opacity 0.3s;
}

.event-badge.visible {
  opacity: 1;
}

.demo-controls {
  display: flex;
  gap: 8px;
  margin-bottom: 10px;
}

.log-panel {
  background: #282c34;
  border-radius: 6px;
  padding: 10px 12px;
  font-family: Consolas, Monaco, monospace;
  font-size: 12px;
  min-height: 90px;
  max-height: 140px;
  overflow-y: auto;
}

.log-item {
  display: flex;
  gap: 8px;
  padding: 3px 0;
  color: #abb2bf;
  border-bottom: 1px solid rgba(255,255,255,0.05);
}

.log-item:last-child {
  border-bottom: none;
}

.log-item .time {
  color: #5c6370;
  min-width: 58px;
}

.log-item.begin .msg { color: #56b6c2; }
.log-item.update .msg { color: #e5c07b; }
.log-item.complete .msg { color: #98c379; }
.log-item.cancel .msg { color: #e06c75; }

.log-empty {
  color: #5c6370;
  text-align: center;
  padding: 20px 0;
}

.circle-box {
  width: 80px;
  height: 80px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  font-weight: bold;
  font-size: 18px;
  transition: all 1s cubic-bezier(0.34, 1.56, 0.64, 1);
}
</style>