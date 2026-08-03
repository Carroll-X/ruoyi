<template>
  <div class="animejs-draggable-container">
    <div class="page-header">
      <h2>Draggable 拖拽模块</h2>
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
            <el-tag size="mini" type="warning">createDraggable()</el-tag>
          </div>
          <p class="desc">
            <code>createDraggable()</code> 为 DOM 元素添加基于物理的拖拽交互，
            支持吸附、边界、映射等高级特性，释放后按弹簧回弹。
          </p>
          <pre class="code-block"><code>// v4.x 概念用法
import { createDraggable } from 'animejs';

const drag = createDraggable('.box', {
  x: { snap: 50 },
  y: { snap: 50 },
  container: '.container',
  releaseStiffness: 40,
  releaseDamping: 20,
  releaseMass: 1,
  onDrag: (e) => console.log(e.x, e.y),
  onRelease: (e) => console.log('released')
});

drag.setX(100);
drag.reset();
drag.revert();</code></pre>
        </el-card>

        <el-card shadow="hover" style="margin-top: 20px;">
          <div slot="header" class="card-header">
            <span>v3.x 替代方案</span>
            <el-tag size="mini" type="success">原生事件 + anime()</el-tag>
          </div>
          <p class="desc">
            v3.x 没有 <code>createDraggable()</code>，可以通过原生
            <code>mousedown/mousemove/mouseup</code> 事件 + <code>anime()</code> 回弹动画实现拖拽。
          </p>
          <pre class="code-block"><code>// v3.x 替代：原生拖拽实现
let isDragging = false;
let startX, startY, initialX, initialY;

box.addEventListener('mousedown', (e) => {
  isDragging = true;
  startX = e.clientX;
  startY = e.clientY;
  initialX = box.offsetLeft;
  initialY = box.offsetTop;
});

document.addEventListener('mousemove', (e) => {
  if (!isDragging) return;
  box.style.left = initialX + e.clientX - startX + 'px';
  box.style.top = initialY + e.clientY - startY + 'px';
});

document.addEventListener('mouseup', () => {
  isDragging = false;
  // anime() 回弹
  anime({ targets: box, left: 0, top: 0, duration: 600, easing: 'easeOutElastic' });
});</code></pre>
        </el-card>
      </el-col>

      <el-col :span="12">
        <el-card shadow="hover">
          <div slot="header" class="card-header">
            <span>v3.x 替代演示 · 拖拽 + 回弹</span>
            <el-tag size="mini" type="info">原生事件</el-tag>
          </div>
          <div class="demo-area" ref="demoArea">
            <div
              class="drag-box"
              ref="dragBox"
              :style="boxStyle"
              @mousedown="onMouseDown"
            >
              <i class="el-icon-rank"></i>
              <span>拖拽我</span>
            </div>
            <div class="demo-hint">按住方块拖动，松开自动回弹</div>
          </div>
          <div class="pos-info">
            X: {{ pos.x.toFixed(0) }}px &nbsp; Y: {{ pos.y.toFixed(0) }}px
          </div>
        </el-card>

        <el-card shadow="hover" style="margin-top: 20px;">
          <div slot="header" class="card-header">
            <span>吸附网格演示</span>
            <el-tag size="mini" type="info">snap to grid</el-tag>
          </div>
          <div class="snap-area" ref="snapArea">
            <div
              class="snap-box"
              ref="snapBox"
              :style="snapStyle"
              @mousedown="onSnapDown"
            >
              <i class="el-icon-grid"></i>
              <span>吸附 40px</span>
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
  name: 'AnimeJsDraggable',
  data() {
    return {
      boxStyle: {},
      snapStyle: {},
      pos: { x: 0, y: 0 },
      isDragging: false,
      isSnapping: false,
      startX: 0,
      startY: 0,
      initialLeft: 0,
      initialTop: 0
    };
  },
  mounted() {
    this._onMouseMove = (e) => this.onMouseMove(e);
    this._onMouseUp = (e) => this.onMouseUp(e);
    document.addEventListener('mousemove', this._onMouseMove);
    document.addEventListener('mouseup', this._onMouseUp);
  },
  beforeDestroy() {
    document.removeEventListener('mousemove', this._onMouseMove);
    document.removeEventListener('mouseup', this._onMouseUp);
  },
  methods: {
    onMouseDown(e) {
      this.isDragging = true;
      const box = this.$refs.dragBox;
      this.startX = e.clientX;
      this.startY = e.clientY;
      this.initialLeft = parseFloat(box.style.left || 0);
      this.initialTop = parseFloat(box.style.top || 0);
      e.preventDefault();
    },
    onMouseMove(e) {
      if (!this.isDragging && !this.isSnapping) return;
      if (this.isDragging) {
        const x = this.initialLeft + e.clientX - this.startX;
        const y = this.initialTop + e.clientY - this.startY;
        this.pos = { x, y };
        this.boxStyle = { left: x + 'px', top: y + 'px' };
      }
      if (this.isSnapping) {
        const x = this.initialLeft + e.clientX - this.startX;
        const y = this.initialTop + e.clientY - this.startY;
        this.snapStyle = { left: x + 'px', top: y + 'px' };
      }
    },
    onMouseUp() {
      if (this.isDragging) {
        this.isDragging = false;
        animate(this.$refs.dragBox, {
          left: 0,
          top: 0,
          duration: 600,
          easing: 'easeOutElastic'
        });
        this.pos = { x: 0, y: 0 };
        this.boxStyle = {};
      }
      if (this.isSnapping) {
        this.isSnapping = false;
        const box = this.$refs.snapBox;
        const left = parseFloat(box.style.left || 0);
        const top = parseFloat(box.style.top || 0);
        const snappedX = Math.round(left / 40) * 40;
        const snappedY = Math.round(top / 40) * 40;
        animate(box, {
          left: snappedX,
          top: snappedY,
          duration: 400,
          easing: 'easeOutBack'
        });
      }
    },
    onSnapDown(e) {
      this.isSnapping = true;
      const box = this.$refs.snapBox;
      this.startX = e.clientX;
      this.startY = e.clientY;
      this.initialLeft = parseFloat(box.style.left || 0);
      this.initialTop = parseFloat(box.style.top || 0);
      e.preventDefault();
    }
  }
};
</script>

<style scoped>
.animejs-draggable-container {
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
  height: 250px;
  background: linear-gradient(135deg, #f5f7fa 0%, #e4e7ed 100%);
  border-radius: 8px;
  overflow: hidden;
  margin-bottom: 10px;
}

.drag-box {
  position: absolute;
  left: 30px;
  top: 80px;
  width: 110px;
  height: 90px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 16px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  color: #fff;
  cursor: grab;
  user-select: none;
  touch-action: none;
  box-shadow: 0 8px 25px rgba(102, 126, 234, 0.35);
}

.drag-box:active {
  cursor: grabbing;
}

.drag-box i {
  font-size: 24px;
  margin-bottom: 6px;
}

.demo-hint {
  position: absolute;
  bottom: 12px;
  left: 50%;
  transform: translateX(-50%);
  color: #909399;
  font-size: 13px;
}

.pos-info {
  text-align: center;
  color: #606266;
  font-size: 13px;
  font-family: 'Courier New', monospace;
  background: #f5f7fa;
  padding: 6px;
  border-radius: 6px;
}

.snap-area {
  position: relative;
  height: 200px;
  background:
    linear-gradient(135deg, #fdfbfb 0%, #ebedee 100%);
  background-image:
    linear-gradient(rgba(0,0,0,0.05) 1px, transparent 1px),
    linear-gradient(90deg, rgba(0,0,0,0.05) 1px, transparent 1px);
  background-size: 40px 40px;
  border-radius: 8px;
  overflow: hidden;
}

.snap-box {
  position: absolute;
  left: 30px;
  top: 60px;
  width: 110px;
  height: 80px;
  background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
  border-radius: 16px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  color: #fff;
  font-size: 12px;
  cursor: grab;
  user-select: none;
  box-shadow: 0 8px 25px rgba(245, 87, 108, 0.35);
}

.snap-box:active {
  cursor: grabbing;
}

.snap-box i {
  font-size: 22px;
  margin-bottom: 4px;
}
</style>