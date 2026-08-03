<template>
  <div class="easings-container">
    <el-row :gutter="20">
      <el-col :span="7">
        <el-card class="info-card" shadow="hover">
          <div slot="header" class="card-header">
            <span>Easings 缓动函数</span>
            <el-tag size="mini" type="success">anime.js 3.x</el-tag>
          </div>
          <div class="content">
            <p class="lead">
              缓动函数（Easing Function）定义了动画属性值随时间变化的速率曲线。
              anime.js 3.x 内置了 <strong>30+ 种</strong> 预设缓动，
              覆盖线性、二次方、三次方、指数、正弦、圆形、带回弹、弹性、弹跳等多种类型。
            </p>

            <h3>使用方式</h3>
            <div class="usage-box">
              <pre><code>import anime from '@/utils/anime';

anime({
  targets: '.box',
  translateX: 260,
  duration: 2000,
  easing: 'easeInOutQuad',
  loop: true,
  direction: 'alternate'
});</code></pre>
            </div>

            <h3>v3.x 常用 easing 字符串</h3>
            <el-descriptions :column="1" border size="small">
              <el-descriptions-item label="linear">匀速线性</el-descriptions-item>
              <el-descriptions-item label="easeIn/Out/InOut + 类型">
                支持 Quad、Cubic、Quart、Quint、Sine、Expo、Circ、Back、Elastic、Bounce
              </el-descriptions-item>
              <el-descriptions-item label="示例">
                easeInQuad · easeOutCubic · easeInOutElastic
              </el-descriptions-item>
            </el-descriptions>
          </div>
        </el-card>

        <el-card class="table-card" shadow="hover" style="margin-top: 20px;">
          <div slot="header" class="card-header">
            <span>全部 31 种缓动函数</span>
            <el-tag size="mini" type="info">点击行即可播放对比</el-tag>
          </div>
          <el-table :data="easingList" border stripe size="mini" class="param-table" @row-click="playRow">
            <el-table-column prop="name" label="缓动函数" width="150">
              <template slot-scope="{ row }">
                <code>{{ row.name }}</code>
              </template>
            </el-table-column>
            <el-table-column prop="category" label="分类" width="100">
              <template slot-scope="{ row }">
                <el-tag :type="tagType(row.category)" size="mini">{{ row.category }}</el-tag>
              </template>
            </el-table-column>
            <el-table-column prop="desc" label="效果说明" />
          </el-table>
        </el-card>
      </el-col>

      <el-col :span="17">
        <el-card class="demo-card" shadow="hover">
          <div slot="header" class="card-header">
            <span>交互式缓动函数演示</span>
            <div>
              <el-button size="mini" type="primary" @click="playAll">播放全部</el-button>
              <el-button size="mini" @click="resetAll">重置</el-button>
            </div>
          </div>

          <div class="demo-section">
            <div class="demo-description">
              <p>
                每一行展示一种缓动函数。点击任一行的方块即可单独播放该缓动动画；
                点击「播放全部」将让所有方块同时运动以直观对比缓动曲线差异。
                动画沿 X 轴移动 <code>260px</code>，持续 <code>2000ms</code>。
              </p>
            </div>

            <div class="easing-demo-area">
              <div
                v-for="ease in easingList"
                :key="ease.name"
                class="easing-row"
                :class="{ active: activeEasing === ease.name }"
                @click="playOne(ease.name)"
              >
                <span class="easing-label">{{ ease.name }}</span>
                <div class="easing-track">
                  <div
                    class="easing-box"
                    :data-name="ease.name"
                    :style="{ background: ease.color }"
                  ></div>
                </div>
                <el-tag
                  v-if="activeEasing === ease.name"
                  size="mini"
                  type="danger"
                  effect="dark"
                >当前</el-tag>
              </div>
            </div>

            <div class="code-snippet">
              <div class="code-title">当前代码片段</div>
              <pre><code>{{ currentCodeSnippet }}</code></pre>
            </div>
          </div>
        </el-card>

        <el-card class="code-card" shadow="hover" style="margin-top: 20px;">
          <div slot="header" class="card-header">
            <span>完整代码示例</span>
            <el-tag size="mini" type="info">anime.js 3.x</el-tag>
          </div>
          <pre class="full-code"><code>import anime from '@/utils/anime';

// 播放单个缓动
anime({
  targets: '.box-easeInOutQuad',
  translateX: 260,
  duration: 2000,
  easing: 'easeInOutQuad',
  loop: true,
  direction: 'alternate'
});

// 同时播放所有缓动用于对比
const list = [
  'linear',
  'easeInQuad', 'easeOutQuad', 'easeInOutQuad',
  'easeInCubic', 'easeOutCubic', 'easeInOutCubic',
  'easeInQuart', 'easeOutQuart', 'easeInOutQuart',
  'easeInQuint', 'easeOutQuint', 'easeInOutQuint',
  'easeInSine', 'easeOutSine', 'easeInOutSine',
  'easeInExpo', 'easeOutExpo', 'easeInOutExpo',
  'easeInCirc', 'easeOutCirc', 'easeInOutCirc',
  'easeInBack', 'easeOutBack', 'easeInOutBack',
  'easeInElastic', 'easeOutElastic', 'easeInOutElastic',
  'easeInBounce', 'easeOutBounce', 'easeInOutBounce'
];

list.forEach(name => {
  anime({
    targets: '.box-' + name,
    translateX: 260,
    duration: 2000,
    easing: name,
    loop: true,
    direction: 'alternate'
  });
});</code></pre>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<script>
import anime from '@/utils/anime';

const EASING_LIST = [
  { name: 'linear', category: '线性', desc: '匀速运动，无任何加减速', color: 'linear-gradient(135deg, #909399 0%, #606266 100%)' },

  { name: 'easeInQuad', category: '二次方', desc: '开始慢，结束快，加速运动', color: 'linear-gradient(135deg, #67c23a 0%, #42b983 100%)' },
  { name: 'easeOutQuad', category: '二次方', desc: '开始快，结束慢，自然减速', color: 'linear-gradient(135deg, #67c23a 0%, #42b983 100%)' },
  { name: 'easeInOutQuad', category: '二次方', desc: '两端慢，中间快，平滑过渡', color: 'linear-gradient(135deg, #67c23a 0%, #42b983 100%)' },

  { name: 'easeInCubic', category: '三次方', desc: '开始慢，结束快，急剧加速', color: 'linear-gradient(135deg, #409eff 0%, #2a5298 100%)' },
  { name: 'easeOutCubic', category: '三次方', desc: '开始快，结束极慢，强力减速', color: 'linear-gradient(135deg, #409eff 0%, #2a5298 100%)' },
  { name: 'easeInOutCubic', category: '三次方', desc: '两端慢，中间极快，突出加速感', color: 'linear-gradient(135deg, #409eff 0%, #2a5298 100%)' },

  { name: 'easeInQuart', category: '四次方', desc: '开始极慢，结束极快', color: 'linear-gradient(135deg, #36cfc9 0%, #13a8a8 100%)' },
  { name: 'easeOutQuart', category: '四次方', desc: '开始极快，结束极慢', color: 'linear-gradient(135deg, #36cfc9 0%, #13a8a8 100%)' },
  { name: 'easeInOutQuart', category: '四次方', desc: '两端极慢，中间极快', color: 'linear-gradient(135deg, #36cfc9 0%, #13a8a8 100%)' },

  { name: 'easeInQuint', category: '五次方', desc: '几乎静止开始，急剧加速', color: 'linear-gradient(135deg, #9254de 0%, #722ed1 100%)' },
  { name: 'easeOutQuint', category: '五次方', desc: '极速开始，几乎静止结束', color: 'linear-gradient(135deg, #9254de 0%, #722ed1 100%)' },
  { name: 'easeInOutQuint', category: '五次方', desc: '两端几乎静止，中间极速', color: 'linear-gradient(135deg, #9254de 0%, #722ed1 100%)' },

  { name: 'easeInSine', category: '正弦', desc: '缓启动，正弦曲线加速', color: 'linear-gradient(135deg, #13c2c2 0%, #08979c 100%)' },
  { name: 'easeOutSine', category: '正弦', desc: '快启动，正弦曲线减速', color: 'linear-gradient(135deg, #13c2c2 0%, #08979c 100%)' },
  { name: 'easeInOutSine', category: '正弦', desc: '最平滑的过渡曲线', color: 'linear-gradient(135deg, #13c2c2 0%, #08979c 100%)' },

  { name: 'easeInExpo', category: '指数', desc: '起始极缓，末端爆发加速', color: 'linear-gradient(135deg, #e6a23c 0%, #f39c12 100%)' },
  { name: 'easeOutExpo', category: '指数', desc: '起始爆发，末端极缓', color: 'linear-gradient(135deg, #e6a23c 0%, #f39c12 100%)' },
  { name: 'easeInOutExpo', category: '指数', desc: '两端极缓，中间爆发', color: 'linear-gradient(135deg, #e6a23c 0%, #f39c12 100%)' },

  { name: 'easeInCirc', category: '圆形', desc: '圆形曲线缓启动', color: 'linear-gradient(135deg, #1890ff 0%, #096dd9 100%)' },
  { name: 'easeOutCirc', category: '圆形', desc: '圆形曲线快结束', color: 'linear-gradient(135deg, #1890ff 0%, #096dd9 100%)' },
  { name: 'easeInOutCirc', category: '圆形', desc: '圆形曲线两端平滑', color: 'linear-gradient(135deg, #1890ff 0%, #096dd9 100%)' },

  { name: 'easeInBack', category: '带回弹', desc: '开始时轻微后退再前进', color: 'linear-gradient(135deg, #f56c6c 0%, #e74c3c 100%)' },
  { name: 'easeOutBack', category: '带回弹', desc: '结束时轻微超越再回正', color: 'linear-gradient(135deg, #f56c6c 0%, #e74c3c 100%)' },
  { name: 'easeInOutBack', category: '带回弹', desc: '两端都有轻微过冲回弹', color: 'linear-gradient(135deg, #f56c6c 0%, #e74c3c 100%)' },

  { name: 'easeInElastic', category: '弹性', desc: '橡皮筋效果启动', color: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)' },
  { name: 'easeOutElastic', category: '弹性', desc: '橡皮筋效果结束', color: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)' },
  { name: 'easeInOutElastic', category: '弹性', desc: '橡皮筋效果两端', color: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)' },

  { name: 'easeInBounce', category: '弹跳', desc: '开始时弹跳', color: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)' },
  { name: 'easeOutBounce', category: '弹跳', desc: '结束时弹跳', color: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)' },
  { name: 'easeInOutBounce', category: '弹跳', desc: '两端弹跳', color: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)' }
];

export default {
  name: 'EasingsDemo',
  data() {
    return {
      easingList: EASING_LIST,
      activeEasing: 'linear',
      animations: []
    };
  },
  computed: {
    currentCodeSnippet() {
      return `import anime from '@/utils/anime';

anime({
  targets: '.box-${this.activeEasing}',
  translateX: 260,
  duration: 2000,
  easing: '${this.activeEasing}',
  loop: true,
  direction: 'alternate'
});`;
    }
  },
  mounted() {
    this.$nextTick(() => {
      this.playAll();
    });
  },
  beforeDestroy() {
    this.killAll();
  },
  methods: {
    tagType(category) {
      const map = {
        '线性': '',
        '二次方': 'success',
        '三次方': 'info',
        '四次方': 'info',
        '五次方': 'info',
        '正弦': 'warning',
        '指数': 'warning',
        '圆形': 'primary',
        '带回弹': 'danger',
        '弹性': 'warning',
        '弹跳': 'danger'
      };
      return map[category] || '';
    },
    killAll() {
      this.animations.forEach(a => {
        try { a.pause(); } catch (e) {}
        try { a.remove(); } catch (e) {}
      });
      this.animations = [];
    },
    playOne(name) {
      this.activeEasing = name;
      try {
        const instance = anime({
          targets: '.easing-box[data-name="' + name + '"]',
          translateX: 260,
          duration: 2000,
          easing: name,
          loop: true,
          direction: 'alternate'
        });
        this.animations.push(instance);
      } catch (error) {
        console.error('Easing ' + name + ' error:', error);
      }
    },
    playRow(row) {
      if (row && row.name) {
        this.playOne(row.name);
      }
    },
    playAll() {
      this.killAll();
      this.$nextTick(() => {
        this.easingList.forEach(ease => {
          try {
            const instance = anime({
              targets: '.easing-box[data-name="' + ease.name + '"]',
              translateX: 260,
              duration: 2000,
              easing: ease.name,
              loop: true,
              direction: 'alternate'
            });
            this.animations.push(instance);
          } catch (error) {
            console.error('Easing ' + ease.name + ' error:', error);
          }
        });
      });
    },
    resetAll() {
      this.killAll();
      this.$nextTick(() => {
        this.easingList.forEach(ease => {
          const box = document.querySelector('.easing-box[data-name="' + ease.name + '"]');
          if (box) box.style.transform = '';
        });
      });
    }
  }
};
</script>

<style scoped>
.easings-container {
  padding: 20px;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.info-card .content .lead {
  line-height: 1.8;
  color: #606266;
  font-size: 13px;
  background: #f0f9ff;
  padding: 10px 12px;
  border-left: 3px solid #409eff;
  border-radius: 4px;
}

.info-card .content h3 {
  margin: 18px 0 10px;
  font-size: 14px;
  color: #303133;
  font-weight: 600;
}

.info-card .content code {
  background: #f5f7fa;
  padding: 2px 6px;
  border-radius: 3px;
  font-family: 'Monaco', 'Menlo', monospace;
  font-size: 12px;
  color: #e6a23c;
}

.usage-box {
  background: #282c34;
  border-radius: 6px;
  padding: 12px;
}

.usage-box pre {
  margin: 0;
}

.usage-box code {
  color: #abb2bf;
  font-family: 'Monaco', 'Menlo', monospace;
  font-size: 12px;
  line-height: 1.6;
  background: transparent;
}

.demo-section {
  padding: 10px;
}

.demo-description {
  margin-bottom: 15px;
  padding: 10px 12px;
  background: #f0f9ff;
  border-left: 3px solid #409eff;
  border-radius: 4px;
}

.demo-description p {
  margin: 0;
  font-size: 13px;
  color: #606266;
  line-height: 1.6;
}

.demo-description code {
  background: #f5f7fa;
  padding: 1px 5px;
  border-radius: 3px;
  font-size: 12px;
  color: #e6a23c;
  font-family: 'Monaco', 'Menlo', monospace;
}

.easing-demo-area {
  background: linear-gradient(135deg, #f5f7fa 0%, #e4e7ed 100%);
  border-radius: 10px;
  padding: 16px 20px;
  margin-bottom: 15px;
  max-height: 620px;
  overflow-y: auto;
}

.easing-row {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 12px;
  padding: 6px 10px;
  border-radius: 6px;
  cursor: pointer;
  transition: background 0.3s;
}

.easing-row:hover {
  background: rgba(64, 158, 255, 0.08);
}

.easing-row.active {
  background: rgba(64, 158, 255, 0.15);
}

.easing-label {
  width: 150px;
  font-size: 12px;
  color: #303133;
  font-family: 'Monaco', 'Menlo', monospace;
  font-weight: 600;
}

.easing-track {
  flex: 1;
  background: #ffffff;
  height: 36px;
  border-radius: 4px;
  position: relative;
  overflow: hidden;
  box-shadow: inset 0 0 4px rgba(0, 0, 0, 0.1);
}

.easing-box {
  position: absolute;
  left: 0;
  top: 0;
  width: 36px;
  height: 36px;
  border-radius: 6px;
  will-change: transform;
}

.code-snippet {
  background: #f5f7fa;
  border-radius: 6px;
  overflow: hidden;
}

.code-title {
  padding: 8px 15px;
  font-size: 12px;
  color: #909399;
  background: #ebeef5;
  border-bottom: 1px solid #dcdfe6;
}

.code-snippet pre {
  margin: 0;
  padding: 15px;
  overflow-x: auto;
}

.code-snippet code {
  font-family: 'Monaco', 'Menlo', monospace;
  font-size: 12px;
  line-height: 1.6;
  color: #303133;
  background: transparent;
  white-space: pre;
}

.param-table {
  margin-top: 8px;
}

.full-code {
  background: #2d2d2d;
  color: #f8f8f2;
  padding: 16px;
  border-radius: 4px;
  font-family: 'Monaco', 'Menlo', monospace;
  font-size: 12px;
  margin: 0;
  overflow-x: auto;
  line-height: 1.6;
  max-height: 520px;
}

.full-code code {
  background: transparent;
  color: inherit;
  padding: 0;
}
</style>
