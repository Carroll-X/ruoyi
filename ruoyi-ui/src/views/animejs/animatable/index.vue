<template>
  <div class="animejs-animatable-container">
    <div class="page-header">
      <h2>Animatable 可动画对象</h2>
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
            <el-tag size="mini" type="warning">createAnimatable()</el-tag>
          </div>
          <p class="desc">
            <code>createAnimatable()</code> 用于创建可动画对象，通过 getter/setter 方式
            直接操作属性值，内部自动处理过渡动画，适用于鼠标跟随、拖拽交互等高频更新场景。
          </p>
          <pre class="code-block"><code>// v4.x 概念用法
import { createAnimatable } from 'animejs';

const obj = createAnimatable('.box', {
  x: 0,
  y: 0,
  scale: 1,
  rotate: 0,
  ease: 'out(3)',
  unit: 'px'
});

obj.x(100);       // 设置 x 值，带动画过渡
obj.y(50);        // 设置 y 值
const cx = obj.x(); // 读取当前 x 值
obj.revert();     // 恢复初始值</code></pre>
        </el-card>

        <el-card shadow="hover" style="margin-top: 20px;">
          <div slot="header" class="card-header">
            <span>v3.x 替代方案</span>
            <el-tag size="mini" type="success">anime()</el-tag>
          </div>
          <p class="desc">
            v3.x 没有 <code>createAnimatable()</code>，可以通过 <code>anime()</code> 创建动画实例，
            或使用 CSS transition 实现类似的平滑过渡效果。
          </p>
          <pre class="code-block"><code>// v3.x 替代：使用 CSS transition
const box = document.querySelector('.box');
box.style.transition = 'transform 0.4s cubic-bezier(0.25, 1, 0.5, 1)';

// 鼠标跟随
document.addEventListener('mousemove', (e) => {
  const x = e.clientX - window.innerWidth / 2;
  const y = e.clientY - window.innerHeight / 2;
  box.style.transform = `translate(${x}px, ${y}px)`;
});</code></pre>
        </el-card>
      </el-col>

      <el-col :span="12">
        <el-card shadow="hover">
          <div slot="header" class="card-header">
            <span>v3.x 替代演示 · 鼠标跟随</span>
            <el-tag size="mini" type="info">CSS transition</el-tag>
          </div>
          <div class="demo-area" ref="demoArea" @mousemove="onMouseMove" @mouseleave="onMouseLeave">
            <div class="demo-square" :style="squareStyle"></div>
            <div class="demo-hint">
              <i class="el-icon-mouse"></i>
              <span>移动鼠标体验平滑跟随效果</span>
            </div>
          </div>
        </el-card>

        <el-card shadow="hover" style="margin-top: 20px;">
          <div slot="header" class="card-header">
            <span>多属性动画</span>
            <el-tag size="mini" type="info">anime()</el-tag>
          </div>
          <div class="multi-area">
            <div class="multi-box" ref="multiBox"></div>
            <div class="multi-controls">
              <el-button size="small" type="primary" @click="animateMulti1">动画 1</el-button>
              <el-button size="small" type="success" @click="animateMulti2">动画 2</el-button>
              <el-button size="small" @click="resetMulti">重置</el-button>
            </div>
          </div>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<script>
import { animate } from '@/utils/anime';

export default {
  name: 'AnimeJsAnimatable',
  data() {
    return {
      squareStyle: {},
      multiAnim: null
    };
  },
  methods: {
    onMouseMove(e) {
      const area = this.$refs.demoArea;
      if (!area) return;
      const bounds = area.getBoundingClientRect();
      const hw = bounds.width / 2;
      const hh = bounds.height / 2;
      const x = Math.min(Math.max(e.clientX - bounds.left - hw, -hw + 30), hw - 30);
      const y = Math.min(Math.max(e.clientY - bounds.top - hh, -hh + 30), hh - 30);
      const dist = Math.sqrt(x * x + y * y);
      const maxDist = Math.sqrt(hw * hw + hh * hh);
      const scale = 1 + (dist / maxDist) * 0.3;
      this.squareStyle = {
        transform: `translate(${x}px, ${y}px) scale(${scale}) rotate(${x * 0.15}deg)`
      };
    },
    onMouseLeave() {
      this.squareStyle = { transform: 'translate(0, 0) scale(1) rotate(0deg)' };
    },
    animateMulti1() {
      if (this.multiAnim) this.multiAnim.pause();
      this.multiAnim = animate(this.$refs.multiBox, {
        translateX: 120,
        translateY: 30,
        scale: 1.6,
        rotate: 90,
        duration: 800,
        easing: 'easeOutCubic'
      });
    },
    animateMulti2() {
      if (this.multiAnim) this.multiAnim.pause();
      this.multiAnim = animate(this.$refs.multiBox, {
        translateX: -100,
        translateY: -20,
        scale: 1.2,
        rotate: -180,
        duration: 800,
        easing: 'easeOutBack'
      });
    },
    resetMulti() {
      if (this.multiAnim) this.multiAnim.pause();
      this.$refs.multiBox.style.transform = '';
    }
  }
};
</script>

<style scoped>
.animejs-animatable-container {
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
  height: 300px;
  background: linear-gradient(135deg, #f5f7fa 0%, #e4e7ed 100%);
  border-radius: 8px;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: crosshair;
}

.demo-square {
  width: 60px;
  height: 60px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 12px;
  box-shadow: 0 8px 25px rgba(102, 126, 234, 0.4);
  will-change: transform;
  pointer-events: none;
  transition: transform 0.4s cubic-bezier(0.25, 1, 0.5, 1);
}

.demo-hint {
  position: absolute;
  bottom: 15px;
  left: 50%;
  transform: translateX(-50%);
  color: #909399;
  font-size: 13px;
  display: flex;
  align-items: center;
  gap: 6px;
  pointer-events: none;
}

.multi-area {
  height: 250px;
  background: linear-gradient(135deg, #fdfbfb 0%, #ebedee 100%);
  border-radius: 8px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 20px;
}

.multi-box {
  width: 80px;
  height: 80px;
  background: linear-gradient(135deg, #43e97b 0%, #38f9d7 100%);
  border-radius: 16px;
  box-shadow: 0 8px 25px rgba(67, 233, 123, 0.35);
  will-change: transform;
  margin-bottom: 20px;
}

.multi-controls {
  display: flex;
  gap: 10px;
}
</style>