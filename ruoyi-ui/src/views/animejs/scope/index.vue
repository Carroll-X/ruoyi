<template>
  <div class="animejs-scope-container">
    <div class="page-header">
      <h2>Scope 作用域模块</h2>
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
            <el-tag size="mini" type="warning">createScope()</el-tag>
          </div>
          <p class="desc">
            <code>createScope()</code> 将动画限定在特定 DOM 子树中执行，
            支持按祖先元素分组 target，方便组件级动画封装。
          </p>
          <pre class="code-block"><code>// v4.x 概念用法
import { createScope } from 'animejs';

const scope = createScope('#app', () => {
  // 此函数中所有选择器仅匹配 #app 下的元素
  createAnimatable('.box', { x: 0, y: 0 });
  stagger('.item', (el) => el.dataset.index);

  const tl = createTimeline();
  tl.add('.item', { x: 100 });
});

scope.refresh();  // 刷新 scope
scope.destroy();   // 销毁 scope</code></pre>
        </el-card>

        <el-card shadow="hover" style="margin-top: 20px;">
          <div slot="header" class="card-header">
            <span>v3.x 替代方案</span>
            <el-tag size="mini" type="success">选择器限定</el-tag>
          </div>
          <p class="desc">
            v3.x 没有 <code>createScope()</code>，可以通过父选择器限定
            <code>targets</code> 来模拟作用域，如 <code>'#app .box'</code>。
          </p>
          <pre class="code-block"><code>// v3.x 替代：父选择器限定
const root = document.querySelector('#app');

// 方案一：用父选择器限定
anime({ targets: '#app .box', translateX: 100 });

// 方案二：获取子元素后传递
const children = root.querySelectorAll('.box');
anime({ targets: children, translateX: 100 });

// 方案三：在组件根元素内查找
const scoped = () => {
  const items = this.$el.querySelectorAll('.item');
  anime({ targets: items, opacity: 1 });
};</code></pre>
        </el-card>
      </el-col>

      <el-col :span="12">
        <el-card shadow="hover">
          <div slot="header" class="card-header">
            <span>v3.x 替代演示</span>
            <el-tag size="mini" type="info">父选择器限定</el-tag>
          </div>
          <p class="desc">
            下面演示通过限定父选择器，让两个相同的子组件独立响应动画：
          </p>
          <div class="demo-row">
            <div class="demo-col">
              <div class="scope-box" ref="boxA">
                <div class="scoped-item" v-for="i in 4" :key="'a'+i" :refkey="'a'+i">A{{ i }}</div>
              </div>
              <el-button size="mini" type="primary" @click="animateA">Scope A</el-button>
            </div>
            <div class="demo-col">
              <div class="scope-box" ref="boxB">
                <div class="scoped-item" v-for="i in 4" :key="'b'+i">B{{ i }}</div>
              </div>
              <el-button size="mini" type="success" @click="animateB">Scope B</el-button>
            </div>
          </div>
          <div class="demo-actions">
            <el-button size="small" @click="resetAll">重置</el-button>
          </div>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<script>
import { animate } from '@/utils/anime';

export default {
  name: 'AnimeJsScope',
  methods: {
    animateA() {
      animate(this.$refs.boxA, {
        translateX: () => [0, 20],
        duration: 500,
        easing: 'easeOutBack'
      });
      const items = this.$refs.boxA.querySelectorAll('.scoped-item');
      animate(items, {
        scale: () => [1, 1.2, 1],
        duration: 600,
        delay: (_, i) => i * 100,
        direction: 'alternate'
      });
    },
    animateB() {
      animate(this.$refs.boxB, {
        translateY: () => [0, -15],
        duration: 500,
        easing: 'easeOutBack'
      });
      const items = this.$refs.boxB.querySelectorAll('.scoped-item');
      animate(items, {
        rotate: () => [0, 180, 360],
        duration: 800,
        delay: (_, i) => i * 80
      });
    },
    resetAll() {
      animate(this.$refs.boxA, { translateX: 0, duration: 300 });
      animate(this.$refs.boxB, { translateY: 0, duration: 300 });
      animate('.scoped-item', { scale: 1, rotate: 0, duration: 300 });
    }
  }
};
</script>

<style scoped>
.animejs-scope-container {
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

.demo-row {
  display: flex;
  gap: 16px;
  margin-bottom: 16px;
}

.demo-col {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
}

.scope-box {
  width: 100%;
  max-width: 140px;
  background: linear-gradient(135deg, #f5f7fa 0%, #e4e7ed 100%);
  border-radius: 10px;
  padding: 12px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.scoped-item {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: #fff;
  padding: 8px 10px;
  border-radius: 6px;
  font-size: 12px;
  font-weight: 600;
  text-align: center;
}

.demo-actions {
  text-align: center;
}
</style>