<template>
  <div class="animejs-adapters-container">
    <div class="page-header">
      <h2>Adapters 适配器模块</h2>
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
            <el-tag size="mini" type="warning">适配器系统</el-tag>
          </div>
          <p class="desc">
            v4.x 引入了适配器系统，支持 React、Vue、Angular 等框架的声明式 API，
            以及自定义 DOM/Canvas/SVG 渲染后端。
          </p>
          <pre class="code-block"><code>// v4.x 概念用法
import { createAdapter } from 'animejs';
import { createReactAdapter } from 'animejs/react';
import { createVueAdapter } from 'animejs/vue';

// React 适配器
function MyComponent() {
  const anim = useAnimate({ x: 0, y: 0 });
  return <div ref={anim}>Hello</div>;
}

// Vue 适配器
<template>
  <div v-animate="{ x: 0, y: 0, scale: 1 }">
    Hello
  </div>
</template>

// 自定义适配器
const canvasAdapter = createAdapter({
  type: 'canvas',
  onInit(ctx) { ... },
  onRender(ctx, state) {
    ctx.clearRect(0, 0, w, h);
    ctx.fillRect(state.x, state.y, 50, 50);
  }
});</code></pre>
        </el-card>

        <el-card shadow="hover" style="margin-top: 20px;">
          <div slot="header" class="card-header">
            <span>v3.x 替代方案</span>
            <el-tag size="mini" type="success">框架原生集成</el-tag>
          </div>
          <p class="desc">
            v3.x 没有官方适配器，可以在组件生命周期钩子中
            手动调用 <code>anime()</code> 实现类似效果。
          </p>
          <pre class="code-block"><code>// v3.x 替代：Vue 集成
// Vue 2
export default {
  mounted() {
    anime({
      targets: this.$refs.box,
      translateX: 100,
      duration: 800
    });
  },
  watch: {
    animate: {
      immediate: true,
      handler(val) {
        if (val) {
          anime({ targets: this.$refs.box, opacity: 1 });
        }
      }
    }
  }
}

// 指令式封装
Vue.directive('anime', {
  bind(el, binding) {
    setTimeout(() => anime({ targets: el, ...binding.value }), 0);
  }
});</code></pre>
        </el-card>
      </el-col>

      <el-col :span="12">
        <el-card shadow="hover">
          <div slot="header" class="card-header">
            <span>v3.x 替代演示 · Vue 指令</span>
            <el-tag size="mini" type="info">自定义指令</el-tag>
          </div>
          <div class="demo-area">
            <div class="adapter-box" ref="adapterBox" :class="{ active: isActive }">
              <i class="el-icon-cpu"></i>
              <span>声明式动画</span>
            </div>
          </div>
          <div class="demo-controls">
            <el-button size="small" type="primary" @click="toggleActive">
              {{ isActive ? '取消激活' : '激活' }}
            </el-button>
            <el-button size="small" @click="animateStagger">Stagger 入场</el-button>
          </div>
        </el-card>

        <el-card shadow="hover" style="margin-top: 20px;">
          <div slot="header" class="card-header">
            <span>Canvas 渲染演示</span>
            <el-tag size="mini" type="info">canvas</el-tag>
          </div>
          <div class="demo-area canvas-area">
            <canvas ref="canvasRef" width="360" height="140"></canvas>
          </div>
          <div class="demo-controls">
            <el-button size="small" type="success" @click="animateCanvas">播放</el-button>
            <el-button size="small" @click="clearCanvas">清空</el-button>
          </div>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<script>
import { animate } from '@/utils/anime';

export default {
  name: 'AnimeJsAdapters',
  data() {
    return {
      isActive: false
    };
  },
  methods: {
    toggleActive() {
      this.isActive = !this.isActive;
      const box = this.$refs.adapterBox;
      if (this.isActive) {
        animate(box, {
          translateX: () => [0, 120],
          scale: () => [1, 1.15],
          duration: 600,
          easing: 'easeOutBack'
        });
      } else {
        animate(box, {
          translateX: () => [120, 0],
          scale: () => [1.15, 1],
          duration: 500,
          easing: 'easeOutCubic'
        });
      }
    },
    animateStagger() {
      const items = this.$refs.adapterBox.querySelectorAll('*');
      animate(items, {
        scale: () => [1, 1.2, 1],
        rotate: () => [0, 10, -10, 0],
        duration: 800,
        delay: (_, i) => i * 100,
        easing: 'easeInOutSine'
      });
    },
    animateCanvas() {
      const canvas = this.$refs.canvasRef;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      const width = canvas.width;
      const height = canvas.height;

      const state = { x: 0 };
      const drawRect = (x, color1, color2) => {
        ctx.clearRect(0, 0, width, height);
        const grad = ctx.createLinearGradient(x, 20, x + 50, 70);
        grad.addColorStop(0, color1);
        grad.addColorStop(1, color2);
        ctx.fillStyle = grad;
        ctx.fillRect(x, 45, 50, 50);
      };
      animate(state, {
        x: () => [0, width - 50],
        duration: 2000,
        easing: 'easeInOutSine',
        onUpdate: () => {
          drawRect(state.x, '#667eea', '#764ba2');
        },
        onComplete: () => {
          setTimeout(() => {
            animate(state, {
              x: () => [width - 50, 0],
              duration: 2000,
              easing: 'easeInOutSine',
              onUpdate: () => {
                drawRect(state.x, '#f093fb', '#f5576c');
              }
            });
          }, 300);
        }
      });
    },
    clearCanvas() {
      const canvas = this.$refs.canvasRef;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  }
};
</script>

<style scoped>
.animejs-adapters-container {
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
  background: linear-gradient(135deg, #f5f7fa 0%, #e4e7ed 100%);
  border-radius: 8px;
  margin-bottom: 12px;
  overflow: hidden;
  min-height: 100px;
  display: flex;
  align-items: center;
  padding: 20px;
}

.demo-area.canvas-area {
  justify-content: center;
}

.adapter-box {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 6px;
  width: 120px;
  height: 80px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: #fff;
  border-radius: 12px;
  font-size: 12px;
  font-weight: 600;
  box-shadow: 0 6px 20px rgba(102, 126, 234, 0.3);
}

.adapter-box i {
  font-size: 24px;
}

.demo-controls {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}
</style>