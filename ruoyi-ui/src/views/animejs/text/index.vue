<template>
  <div class="animejs-text-container">
    <div class="page-header">
      <h2>Text 文字动画模块</h2>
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
            <el-tag size="mini" type="warning">文字专用工具</el-tag>
          </div>
          <p class="desc">
            v4.x 新增了文字拆分动画的辅助 API，如逐字、逐词、逐行动画，
            以及 Typewriter 打字机效果。
          </p>
          <pre class="code-block"><code>// v4.x 概念用法
import { createText, createSplitText, createTypewriter } from 'animejs';

// 逐字动画
createText('.title', '逐字动画', {
  charDelay: 50,
  onEnter: (char, i) => {
    anime({ targets: char, opacity: [0, 1], translateY: [20, 0] });
  }
});

// 打字机效果
const tw = createTypewriter('.output', {
  speed: 50,
  cursor: '|'
});
tw.type('Hello World');

// 文字拆分
const split = createSplitText('.paragraph', { type: 'words' });
anime({ targets: split.words, opacity: [0, 1], delay: anime.stagger(100) });</code></pre>
        </el-card>

        <el-card shadow="hover" style="margin-top: 20px;">
          <div slot="header" class="card-header">
            <span>v3.x 替代方案</span>
            <el-tag size="mini" type="success">手动拆分</el-tag>
          </div>
          <p class="desc">
            v3.x 没有文字拆分工具，可以手动将文字拆分为 span 包裹每个字符，
            然后用 <code>anime.stagger()</code> 实现逐字动画。
          </p>
          <pre class="code-block"><code>// v3.x 替代：手动拆分
const text = document.querySelector('.title');
const chars = text.textContent.split('').map(c => {
  const span = document.createElement('span');
  span.textContent = c === ' ' ? '\u00A0' : c;
  return span;
});
text.textContent = '';
chars.forEach(c => text.appendChild(c));

anime({
  targets: '.title span',
  opacity: [0, 1],
  translateY: [20, 0],
  delay: anime.stagger(60),
  duration: 600,
  easing: 'easeOutBack'
});

// 打字机
let i = 0;
const text = 'Hello World';
const interval = setInterval(() => {
  el.textContent = text.slice(0, ++i);
  if (i >= text.length) clearInterval(interval);
}, 100);</code></pre>
        </el-card>
      </el-col>

      <el-col :span="12">
        <el-card shadow="hover">
          <div slot="header" class="card-header">
            <span>v3.x 替代演示 · 逐字动画</span>
            <el-tag size="mini" type="info">手动拆分</el-tag>
          </div>
          <div class="demo-area">
            <div class="text-demo" ref="charDemo">
              <span v-for="(char, i) in charArray" :key="'c'+i" class="char">
                {{ char === ' ' ? '\u00A0' : char }}
              </span>
            </div>
          </div>
          <div class="demo-controls">
            <el-button size="small" type="primary" @click="animateChars">播放</el-button>
            <el-button size="small" @click="resetChars">重置</el-button>
          </div>
        </el-card>

        <el-card shadow="hover" style="margin-top: 20px;">
          <div slot="header" class="card-header">
            <span>打字机效果演示</span>
            <el-tag size="mini" type="info">typewriter</el-tag>
          </div>
          <div class="demo-area">
            <div class="typewriter">
              <span class="typed">{{ typedText }}</span>
              <span class="cursor" :class="{ blink: isTyping }">|</span>
            </div>
          </div>
          <div class="demo-controls">
            <el-button size="small" type="success" @click="typewrite">开始</el-button>
            <el-button size="small" @click="typedText = ''">清空</el-button>
          </div>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<script>
import { animate } from '@/utils/anime';

export default {
  name: 'AnimeJsText',
  data() {
    return {
      fullText: 'Hello Anime.js!',
      charArray: [],
      typedText: '',
      isTyping: false
    };
  },
  mounted() {
    this.charArray = this.fullText.split('');
  },
  methods: {
    animateChars() {
      const chars = this.$refs.charDemo.querySelectorAll('.char');
      animate(chars, {
        opacity: () => [0, 1],
        translateY: () => [25, 0],
        rotate: () => [-15, 0],
        delay: (_, i) => i * 80,
        duration: 600,
        easing: 'easeOutBack'
      });
    },
    resetChars() {
      const chars = this.$refs.charDemo.querySelectorAll('.char');
      animate(chars, {
        opacity: 0,
        translateY: 25,
        rotate: -15,
        duration: 300
      });
    },
    typewrite() {
      if (this.isTyping) return;
      this.typedText = '';
      this.isTyping = true;
      const full = 'Hello, Anime.js v3.x!';
      let i = 0;
      const timer = setInterval(() => {
        this.typedText += full[i++];
        if (i >= full.length) {
          clearInterval(timer);
          this.isTyping = false;
        }
      }, 80);
    }
  }
};
</script>

<style scoped>
.animejs-text-container {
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
  padding: 30px 20px;
  margin-bottom: 12px;
  min-height: 100px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.text-demo {
  font-size: 32px;
  font-weight: 800;
  color: #303133;
  display: flex;
  gap: 2px;
  font-family: 'Segoe UI', Arial, sans-serif;
}

.text-demo .char {
  display: inline-block;
  opacity: 0;
  transform: translateY(25px) rotate(-15deg);
}

.demo-controls {
  display: flex;
  gap: 8px;
}

.typewriter {
  font-family: Consolas, Monaco, monospace;
  font-size: 20px;
  color: #303133;
  background: #fff;
  padding: 12px 16px;
  border-radius: 6px;
  min-width: 240px;
  white-space: nowrap;
  overflow: hidden;
}

.typewriter .cursor {
  color: #409EFF;
  font-weight: bold;
  opacity: 1;
}

.typewriter .cursor.blink {
  animation: blink 0.6s step-end infinite;
}

@keyframes blink {
  50% { opacity: 0; }
}
</style>