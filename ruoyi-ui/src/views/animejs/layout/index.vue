<template>
  <div class="animejs-layout-container">
    <div class="page-header">
      <h2>Layout 布局动画模块</h2>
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
            <el-tag size="mini" type="warning">createLayout()</el-tag>
          </div>
          <p class="desc">
            <code>createLayout()</code> 用于在两种 HTML 布局状态间自动平滑过渡，
            支持 grid、flex-direction、DOM 顺序等属性的动画切换。
          </p>
          <pre class="code-block"><code>// v4.x 概念用法
import { createLayout } from 'animejs';

const layout = createLayout('.root', {
  duration: 1000,
  ease: 'inOutCubic',
  delay: stagger(100)
});

// 切换布局
layout.update(({ root }) => {
  root.dataset.grid = mode;  // 修改数据属性
});

// 进入/退出动画
layout.update(({ root }) => {
  root.appendChild(newItem);
}, {
  enterFrom: { opacity: 0, scale: 0.5 },
  leaveTo: { opacity: 0, scale: 0.5 }
});</code></pre>
        </el-card>

        <el-card shadow="hover" style="margin-top: 20px;">
          <div slot="header" class="card-header">
            <span>v3.x 替代方案</span>
            <el-tag size="mini" type="success">CSS transition + anime()</el-tag>
          </div>
          <p class="desc">
            v3.x 没有 <code>createLayout()</code>，可以用 CSS transition 对
            transform/opacity 属性进行过渡，或用 <code>anime()</code> 手动编排入场动画。
          </p>
          <pre class="code-block"><code>// v3.x 替代方案
// 1. CSS transition 平滑过渡
.root {
  transition: transform 0.6s ease, opacity 0.6s ease;
}

// 2. 切换 class 触发过渡
.root.grid-2 .card {
  grid-column: 2;
}

// 3. 用 anime() 做入场动画
anime({
  targets: '.new-item',
  opacity: [0, 1],
  translateY: [30, 0],
  duration: 600,
  delay: anime.stagger(80)
});</code></pre>
        </el-card>
      </el-col>

      <el-col :span="12">
        <el-card shadow="hover">
          <div slot="header" class="card-header">
            <span>网格布局循环切换</span>
            <el-tag size="mini" type="info">CSS Grid</el-tag>
          </div>
          <div class="demo-box">
            <div class="layout-root" :data-grid="currentGrid">
              <div class="card card-1">1</div>
              <div class="card card-2">2</div>
              <div class="card card-3">3</div>
              <div class="card card-4">4</div>
            </div>
          </div>
          <div class="demo-controls">
            <el-button size="small" type="primary" @click="nextGrid">切换布局</el-button>
            <el-button size="small" @click="resetGrid">重置</el-button>
            <el-tag size="small" type="info">当前: grid-{{ currentGrid }}</el-tag>
          </div>
        </el-card>

        <el-card shadow="hover" style="margin-top: 20px;">
          <div slot="header" class="card-header">
            <span>列表/网格视图切换</span>
            <el-tag size="mini" type="info">display toggle</el-tag>
          </div>
          <div class="demo-box">
            <div class="view-root" :class="viewMode">
              <div v-for="item in viewItems" :key="item.id" class="view-item">
                <div class="avatar" :style="{ background: item.color }">{{ item.name[0] }}</div>
                <div class="info">
                  <div class="name">{{ item.name }}</div>
                  <div class="desc">{{ item.desc }}</div>
                </div>
              </div>
            </div>
          </div>
          <div class="demo-controls">
            <el-button size="small" :type="viewMode === 'list' ? 'primary' : ''" @click="viewMode = 'list'">列表</el-button>
            <el-button size="small" :type="viewMode === 'grid' ? 'primary' : ''" @click="viewMode = 'grid'">网格</el-button>
          </div>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<script>
export default {
  name: 'AnimeJsLayout',
  data() {
    return {
      gridIndex: 1,
      currentGrid: '1',
      viewMode: 'list',
      viewItems: [
        { id: 1, name: 'Alice', desc: '前端', color: '#667eea' },
        { id: 2, name: 'Bob', desc: '后端', color: '#f093fb' },
        { id: 3, name: 'Charlie', desc: '全栈', color: '#4facfe' },
        { id: 4, name: 'Diana', desc: 'UI', color: '#43e97b' }
      ]
    };
  },
  methods: {
    nextGrid() {
      this.gridIndex = (this.gridIndex % 4) + 1;
      this.currentGrid = String(this.gridIndex);
    },
    resetGrid() {
      this.gridIndex = 1;
      this.currentGrid = '1';
    }
  }
};
</script>

<style scoped>
.animejs-layout-container {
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

.demo-box {
  background: linear-gradient(135deg, #f5f7fa 0%, #e4e7ed 100%);
  border-radius: 10px;
  padding: 20px;
  margin-bottom: 12px;
  min-height: 220px;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}

.demo-controls {
  display: flex;
  gap: 8px;
  align-items: center;
}

.layout-root {
  width: 100%;
  max-width: 340px;
  aspect-ratio: 4 / 3;
  display: grid;
  grid-template-columns: 1fr 1fr;
  grid-template-rows: 1fr 1fr 1fr;
  gap: 10px;
  transition: all 0.5s ease;
}

.layout-root .card {
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 10px;
  color: #fff;
  font-weight: 700;
  font-size: 24px;
  transition: all 0.5s ease;
}

.layout-root .card-1 { background: linear-gradient(135deg, #667eea, #764ba2); }
.layout-root .card-2 { background: linear-gradient(135deg, #f093fb, #f5576c); }
.layout-root .card-3 { background: linear-gradient(135deg, #4facfe, #00f2fe); }
.layout-root .card-4 { background: linear-gradient(135deg, #43e97b, #38f9d7); }

.layout-root[data-grid="1"] .card:nth-child(1) { grid-column: 1; grid-row: 1 / 3; }
.layout-root[data-grid="1"] .card:nth-child(2) { grid-column: 2; grid-row: 1; }
.layout-root[data-grid="1"] .card:nth-child(3) { grid-column: 1; grid-row: 3; }
.layout-root[data-grid="1"] .card:nth-child(4) { grid-column: 2; grid-row: 2 / 4; }

.layout-root[data-grid="2"] {
  grid-template-columns: repeat(3, 1fr);
  grid-template-rows: 1fr 1fr;
}
.layout-root[data-grid="2"] .card:nth-child(1),
.layout-root[data-grid="2"] .card:nth-child(4) { grid-row: 1 / 3; }

.layout-root[data-grid="3"] {
  grid-template-columns: 1fr 1fr;
}
.layout-root[data-grid="3"] .card:nth-child(1) { grid-column: 1; grid-row: 3; }
.layout-root[data-grid="3"] .card:nth-child(2) { grid-column: 1; grid-row: 1 / 3; }
.layout-root[data-grid="3"] .card:nth-child(3) { grid-column: 2; grid-row: 1 / 3; }
.layout-root[data-grid="3"] .card:nth-child(4) { grid-column: 2; grid-row: 3; }

.layout-root[data-grid="4"] {
  grid-template-columns: repeat(2, 1fr);
  grid-template-rows: 1fr 1fr;
}

.view-root {
  width: 100%;
  max-width: 340px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  transition: all 0.5s ease;
}

.view-root .view-item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 12px;
  background: #fff;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
  transition: all 0.5s ease;
}

.view-root .avatar {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  font-weight: bold;
  flex-shrink: 0;
}

.view-root .name {
  font-weight: 600;
  color: #303133;
  font-size: 13px;
}

.view-root .desc {
  font-size: 12px;
  color: #909399;
}

.view-root.grid {
  flex-direction: row;
  flex-wrap: wrap;
}

.view-root.grid .view-item {
  width: calc(50% - 5px);
  flex-direction: column;
  text-align: center;
  padding: 14px 10px;
}
</style>