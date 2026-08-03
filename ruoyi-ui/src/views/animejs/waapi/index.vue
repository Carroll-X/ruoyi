<template>
  <div class="animejs-waapi-container">
    <div class="page-header">
      <h2>Web Animations API 集成</h2>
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
            <el-tag size="mini" type="warning">WAAPI 底层</el-tag>
          </div>
          <p class="desc">
            v4.x 基于 Web Animations API 构建，支持直接操作 KeyframeEffect、
            Animation 对象，与浏览器原生动画系统深度集成。
          </p>
          <pre class="code-block"><code>// v4.x 概念用法
import { createKeyframeEffect, createAnimation } from 'animejs';

// 创建 KeyframeEffect
const effect = createKeyframeEffect('.box', [
  { transform: 'translateX(0)' },
  { transform: 'translateX(200px)' }
], {
  duration: 1000,
  easing: 'ease-in-out',
  fill: 'forwards'
});

// 包装为 Animation 对象
const anim = createAnimation(effect);
anim.play();
anim.pause();
anim.currentTime = 500;  // 任意跳转时间
anim.reverse();

// 转换为 WAAPI 原生对象
const native = anim.toWAAPI();
native.playbackRate = 2;
native.play();</code></pre>
        </el-card>

        <el-card shadow="hover" style="margin-top: 20px;">
          <div slot="header" class="card-header">
            <span>v3.x 替代方案</span>
            <el-tag size="mini" type="success">原生 animate()</el-tag>
          </div>
          <p class="desc">
            v3.x 使用 <code>requestAnimationFrame</code> 驱动，可通过
            浏览器原生 <code>element.animate()</code> 或 <code>anime()</code> 实现类似效果。
          </p>
          <pre class="code-block"><code>// v3.x 替代：原生 WAAPI
const el = document.querySelector('.box');

// 浏览器原生 animate()
const animation = el.animate([
  { transform: 'translateX(0)' },
  { transform: 'translateX(200px)' }
], {
  duration: 1000,
  easing: 'ease-in-out',
  fill: 'forwards'
});

animation.play();
animation.pause();
animation.currentTime = 500;
animation.playbackRate = 2;

// anime() 模拟
anime({
  targets: '.box',
  translateX: 200,
  duration: 1000,
  easing: 'easeInOutSine'
});</code></pre>
        </el-card>
      </el-col>

      <el-col :span="12">
        <el-card shadow="hover">
          <div slot="header" class="card-header">
            <span>v3.x 替代演示</span>
            <el-tag size="mini" type="info">element.animate()</el-tag>
          </div>
          <div class="demo-area" ref="demoArea">
            <div class="waapi-box" ref="waapiBox">
              <i class="el-icon-loading"></i>
            </div>
            <div class="time-display">
              进度: {{ (progress * 100).toFixed(1) }}%
            </div>
          </div>
          <div class="demo-controls">
            <el-button size="small" type="primary" @click="playWAAPI">播放</el-button>
            <el-button size="small" @click="pauseWAAPI">暂停</el-button>
            <el-button size="small" @click="reverseWAAPI">反向</el-button>
            <el-button size="small" @click="seekWAAPI">跳转50%</el-button>
          </div>
        </el-card>

        <el-card shadow="hover" style="margin-top: 20px;">
          <div slot="header" class="card-header">
            <span>playbackRate 演示</span>
            <el-tag size="mini" type="info">变速</el-tag>
          </div>
          <div class="demo-area">
            <div
              class="speed-box"
              ref="speedBox"
              :style="speedStyle"
            >
              {{ speedLabel }}x
            </div>
          </div>
          <div class="demo-controls">
            <el-button size="mini" @click="setSpeed(0.5)">0.5x</el-button>
            <el-button size="mini" @click="setSpeed(1)">1x</el-button>
            <el-button size="mini" @click="setSpeed(2)">2x</el-button>
          </div>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<script>
import { animate } from '@/utils/anime';

export default {
  name: 'AnimeJsWaapi',
  data() {
    return {
      progress: 0,
      waapiAnim: null,
      speedStyle: {},
      speedLabel: 1
    };
  },
  mounted() {
    this.playWAAPI();
  },
  methods: {
    playWAAPI() {
      const el = this.$refs.waapiBox;
      if (!el) return;
      if (this.waapiAnim) this.waapiAnim.cancel();

      this.waapiAnim = el.animate([
        { transform: 'translateX(0) rotate(0deg)' },
        { transform: 'translateX(200px) rotate(180deg)', offset: 0.5 },
        { transform: 'translateX(0) rotate(360deg)' }
      ], {
        duration: 3000,
        easing: 'ease-in-out',
        fill: 'forwards'
      });

      this.waapiAnim.onupdate = () => {
        this.progress = this.waapiAnim.currentTime / this.waapiAnim.effect.getComputedTiming().duration;
      };
      this.waapiAnim.onfinish = () => {
        this.progress = 1;
      };
      this.waapiAnim.play();
    },
    pauseWAAPI() {
      if (this.waapiAnim) {
        if (this.waapiAnim.playState === 'paused') {
          this.waapiAnim.play();
        } else {
          this.waapiAnim.pause();
        }
      }
    },
    reverseWAAPI() {
      if (this.waapiAnim) {
        this.waapiAnim.reverse();
      }
    },
    seekWAAPI() {
      if (this.waapiAnim) {
        const dur = this.waapiAnim.effect.getComputedTiming().duration;
        this.waapiAnim.currentTime = dur / 2;
      }
    },
    setSpeed(rate) {
      this.speedLabel = rate;
      animate(this.$refs.speedBox, {
        translateX: () => [0, 180, 0],
        rotate: () => [0, 180, 360],
        duration: 2000 / rate,
        easing: 'easeInOutSine'
      });
    }
  }
};
</script>

<style scoped>
.animejs-waapi-container {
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
  height: 100px;
  background: linear-gradient(135deg, #f5f7fa 0%, #e4e7ed 100%);
  border-radius: 8px;
  margin-bottom: 12px;
  overflow: hidden;
}

.waapi-box {
  position: absolute;
  left: 20px;
  top: 50%;
  transform: translateY(-50%);
  width: 50px;
  height: 50px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  font-size: 22px;
}

.time-display {
  position: absolute;
  bottom: 10px;
  right: 12px;
  color: #606266;
  font-size: 12px;
  font-family: Consolas, Monaco, monospace;
  background: rgba(255,255,255,0.8);
  padding: 3px 8px;
  border-radius: 4px;
}

.demo-controls {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}

.speed-box {
  width: 60px;
  height: 60px;
  background: linear-gradient(135deg, #43e97b 0%, #38f9d7 100%);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  font-weight: bold;
  font-size: 14px;
  margin: 20px;
}
</style>