<template>
  <div class="animejs-timeline-container">
    <div class="page-header">
      <div class="header-left">
        <h2>Timeline 时间轴 (v3.x)</h2>
        <el-tag size="medium" type="danger">anime.js 3.x</el-tag>
        <el-tag size="medium" type="success">核心功能</el-tag>
      </div>
      <el-button type="text" @click="openDocs">
        <i class="el-icon-link"></i> 官方文档
      </el-button>
    </div>

    <el-row :gutter="20">
      <!-- 左侧说明 -->
      <el-col :span="10">
        <el-card shadow="hover">
          <div slot="header" class="card-header">
            <span>功能说明</span>
            <el-tag size="mini" type="info">anime.timeline()</el-tag>
          </div>
          <div class="info-content">
            <p>
              <code>anime.timeline()</code> 用于创建复杂的时间轴动画序列。
              通过 <code>tl.add(targets, params, position)</code> 可以按绝对时间、相对时间或绝对偏移方式
              精确控制每个动画的开始时刻。
            </p>

            <h4>核心方法</h4>
            <el-table :data="methodRows" border size="mini">
              <el-table-column prop="name" label="方法" width="120">
                <template slot-scope="scope">
                  <code>{{ scope.row.name }}</code>
                </template>
              </el-table-column>
              <el-table-column prop="desc" label="说明" />
            </el-table>

            <h4>时间位置 (position)</h4>
            <el-table :data="positionRows" border size="mini">
              <el-table-column prop="type" label="格式" width="150">
                <template slot-scope="scope">
                  <code>{{ scope.row.type }}</code>
                </template>
              </el-table-column>
              <el-table-column prop="desc" label="说明" />
            </el-table>
          </div>
        </el-card>

        <el-card shadow="hover" style="margin-top: 16px;">
          <div slot="header" class="card-header">
            <span>全局参数</span>
          </div>
          <div class="control-list">
            <div class="control-item">
              <div class="control-label">
                <span>duration</span>
                <el-tag size="mini">{{ params.duration }}ms</el-tag>
              </div>
              <el-slider v-model="params.duration" :min="200" :max="2000" :step="50" @change="rebuildTimeline" />
            </div>

            <div class="control-item">
              <div class="control-label">
                <span>loop</span>
                <el-tag size="mini">{{ params.loop === true ? 'true' : params.loop }}</el-tag>
              </div>
              <el-radio-group v-model="loopMode" @change="onLoopModeChange">
                <el-radio :label="true">无限循环</el-radio>
                <el-radio :label="false">不循环</el-radio>
                <el-radio :label="2">2 次</el-radio>
                <el-radio :label="5">5 次</el-radio>
              </el-radio-group>
            </div>

            <div class="control-item">
              <div class="control-label">
                <span>direction</span>
                <el-tag size="mini">{{ params.direction }}</el-tag>
              </div>
              <el-radio-group v-model="directionMode" @change="onDirectionChange">
                <el-radio label="">normal</el-radio>
                <el-radio label="reverse">reverse</el-radio>
                <el-radio label="alternate">alternate</el-radio>
              </el-radio-group>
            </div>

            <div class="control-item">
              <div class="control-label">
                <span>easing</span>
                <el-tag size="mini">{{ params.easing }}</el-tag>
              </div>
              <el-select v-model="params.easing" @change="rebuildTimeline">
                <el-option label="linear" value="linear" />
                <el-option label="easeInOutQuad" value="easeInOutQuad" />
                <el-option label="easeInOutCubic" value="easeInOutCubic" />
                <el-option label="easeInOutQuart" value="easeInOutQuart" />
                <el-option label="easeOutElastic" value="easeOutElastic" />
                <el-option label="easeOutBounce" value="easeOutBounce" />
              </el-select>
            </div>
          </div>
        </el-card>
      </el-col>

      <!-- 右侧演示区 -->
      <el-col :span="14">
        <!-- 演示一：基础时间线 -->
        <el-card shadow="hover">
          <div slot="header" class="card-header">
            <span>演示一 · 基础时间线</span>
            <div>
              <el-tag size="mini" type="info">tl.add('.box', params, 500)</el-tag>
              <el-tag size="mini" type="primary">tl.add('.box2', params, '-=500')</el-tag>
              <el-tag size="mini" type="warning">tl.add('.box3', params, 0)</el-tag>
            </div>
          </div>

          <div class="demo-stage">
            <div class="stats-bar">
              <div class="stat-item">
                <span class="stat-label">currentTime</span>
                <span class="stat-value">{{ currentTime.toFixed(0) }} <small>ms</small></span>
              </div>
              <div class="stat-item">
                <span class="stat-label">totalDuration</span>
                <span class="stat-value">{{ totalDuration }} <small>ms</small></span>
              </div>
              <div class="stat-item">
                <span class="stat-label">loopCount</span>
                <span class="stat-value">{{ loopCount }}</span>
              </div>
              <div class="stat-item">
                <span class="stat-label">state</span>
                <span class="stat-value" :style="{ color: stateColor }">{{ stateText }}</span>
              </div>
            </div>

            <div class="progress-row">
              <span class="progress-label">进度</span>
              <el-progress
                :percentage="progressPercent"
                :color="progressColor"
                :stroke-width="14"
                style="flex: 1;"
              />
              <span class="progress-value">{{ progressPercent.toFixed(1) }}%</span>
            </div>

            <div class="shape-stage">
              <div class="shape-row">
                <div ref="box1" class="shape box box1">box (500ms)</div>
                <div ref="box2" class="shape box box2">box2 (-=500)</div>
                <div ref="box3" class="shape box box3">box3 (0)</div>
              </div>
            </div>

            <div class="legend-row">
              <el-tag size="small" effect="plain">● box1 绝对时间 500ms</el-tag>
              <el-tag size="small" type="primary" effect="plain">● box2 相对 '-=500' 与前一个重叠</el-tag>
              <el-tag size="small" type="warning" effect="plain">● box3 在 0ms 开始同时运行</el-tag>
            </div>
          </div>

          <div class="demo-controls">
            <el-button type="primary" icon="el-icon-video-play" @click="play">play()</el-button>
            <el-button icon="el-icon-video-pause" @click="pause">pause()</el-button>
            <el-button icon="el-icon-refresh-right" @click="restart">restart()</el-button>
            <el-button icon="el-icon-next" @click="seekForward">seek(+100)</el-button>
            <el-button icon="el-icon-close" @click="kill">kill()</el-button>
          </div>

          <div class="seek-control">
            <span>seek()</span>
            <el-slider
              v-model="seekValue"
              :min="0"
              :max="totalDuration"
              :step="10"
              show-input
              @change="onSeek"
              style="flex: 1; margin: 0 16px;"
            />
          </div>
        </el-card>

        <!-- 演示二：相对时间定位 -->
        <el-card shadow="hover" style="margin-top: 16px;">
          <div slot="header" class="card-header">
            <span>演示二 · 相对时间定位</span>
            <el-tag size="mini" type="info">+=500 / -=250 / 500</el-tag>
          </div>

          <div class="demo-stage">
            <p class="demo-desc">
              通过绝对时间 <code>500</code>、相对前一个结束时间偏移 <code>'+=500'</code>、
              与前一个元素重叠 <code>'-=250'</code> 组合出多种时间定位。
            </p>
            <div class="shape-stage alt-stage">
              <div class="shape-row">
                <div ref="circle1" class="shape circle circle1">1</div>
                <div ref="circle2" class="shape circle circle2">2</div>
                <div ref="circle3" class="shape circle circle3">3</div>
                <div ref="circle4" class="shape circle circle4">4</div>
              </div>
            </div>
            <div class="legend-row">
              <el-tag size="small" type="info" effect="plain">circle1: 0ms</el-tag>
              <el-tag size="small" type="primary" effect="plain">circle2: '+=500' (结束后 500ms)</el-tag>
              <el-tag size="small" type="warning" effect="plain">circle3: '-=250' (结束前 250ms 重叠)</el-tag>
              <el-tag size="small" type="success" effect="plain">circle4: 1500ms (绝对)</el-tag>
            </div>

            <div class="inline-controls">
              <el-button size="small" type="primary" @click="playRelDemo">play</el-button>
              <el-button size="small" @click="restartRelDemo">restart</el-button>
              <el-button size="small" @click="pauseRelDemo">pause</el-button>
            </div>
          </div>
        </el-card>

        <!-- 演示三：回调函数 -->
        <el-card shadow="hover" style="margin-top: 16px;">
          <div slot="header" class="card-header">
            <span>演示三 · 回调函数</span>
            <el-tag size="mini" type="info">tl.add(fn, position)</el-tag>
          </div>

          <div class="demo-stage">
            <p class="demo-desc">
              <code>tl.add(() => console.log('done'), 2000)</code> — 在指定时间位置触发回调。
            </p>

            <div class="callback-grid">
              <div class="callback-item" :class="{ active: callbackFired[0] }">
                <span class="cb-time">500ms</span>
                <span class="cb-label">onBegin 触发</span>
              </div>
              <div class="callback-item" :class="{ active: callbackFired[1] }">
                <span class="cb-time">1500ms</span>
                <span class="cb-label">动画进行中</span>
              </div>
              <div class="callback-item" :class="{ active: callbackFired[2] }">
                <span class="cb-time">2500ms</span>
                <span class="cb-label">中间回调</span>
              </div>
              <div class="callback-item" :class="{ active: callbackFired[3] }">
                <span class="cb-time">3500ms</span>
                <span class="cb-label">onComplete 触发</span>
              </div>
            </div>

            <div class="log-panel">
              <div class="log-header">
                <span>Console 输出</span>
                <el-button type="text" size="mini" @click="clearLog">清空</el-button>
              </div>
              <div class="log-body">
                <div v-for="(line, idx) in logLines" :key="idx" class="log-line">
                  <span class="log-time">[{{ line.time }}ms]</span>
                  <span class="log-msg">{{ line.msg }}</span>
                </div>
                <div v-if="logLines.length === 0" class="log-empty">暂无日志</div>
              </div>
            </div>

            <div class="inline-controls">
              <el-button size="small" type="primary" @click="playCbDemo">play</el-button>
              <el-button size="small" @click="restartCbDemo">restart</el-button>
            </div>
          </div>
        </el-card>

        <!-- 代码示例 -->
        <el-card shadow="hover" style="margin-top: 16px;">
          <div slot="header" class="card-header">
            <span>代码示例</span>
            <el-button size="mini" type="text" icon="el-icon-document-copy" @click="copyCode">复制</el-button>
          </div>

          <el-tabs v-model="activeTab">
            <el-tab-pane label="基础用法" name="basic">
              <pre class="code-block"><code>import anime, { createTimeline } from '@/utils/anime';

// 方式一：使用 createTimeline 包装函数
const tl = createTimeline({
  duration: 750,
  loop: true,
  direction: 'alternate'
});

// 方式二：直接调用 anime.timeline()
const tl2 = anime.timeline({
  duration: 750,
  loop: true,
  direction: 'alternate'
});

// 绝对时间 (ms)
tl.add('.box', { translateX: 250 }, 500);

// 相对前一个结束时间偏移
tl.add('.box2', { translateX: 250 }, '-=500');

// 与第一个同时开始
tl.add('.box3', { translateX: 250, rotate: '1turn' }, 0);

// 回调
tl.add(() => console.log('done'), 2000);

tl.play();</code></pre>
            </el-tab-pane>

            <el-tab-pane label="相对时间" name="relative">
              <pre class="code-block"><code>// 绝对时间
tl.add('.circle1', { translateX: 100 }, 0);

// 前一个结束后再延迟 500ms
tl.add('.circle2', { translateX: 100 }, '+=500');

// 与前一个元素结束前 250ms 重叠
tl.add('.circle3', { translateX: 100 }, '-=250');

// 指定绝对时间
tl.add('.circle4', { translateX: 100 }, 1500);</code></pre>
            </el-tab-pane>

            <el-tab-pane label="播放控制" name="control">
              <pre class="code-block"><code>const tl = anime.timeline({
  duration: 750,
  loop: true
});

tl.add('.box', { translateX: 250 });

// 方法
tl.play();      // 开始/恢复播放
tl.pause();     // 暂停
tl.restart();   // 从头重新播放
tl.seek(500);   // 跳转到 500ms 位置
tl.kill();      // 停止并销毁

// 属性
tl.currentTime; // 当前时间
tl.duration;    // 总时长
tl.playbackRate;// 播放速率</code></pre>
            </el-tab-pane>
          </el-tabs>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<script>
import anime, { createTimeline } from '@/utils/anime';

export default {
  name: 'AnimeJsTimeline',
  data() {
    return {
      params: {
        duration: 750,
        loop: true,
        direction: '',
        easing: 'easeInOutQuad'
      },

      loopMode: true,
      directionMode: '',

      activeTab: 'basic',
      codeType: 'basic',

      tl: null,
      relTl: null,
      cbTl: null,

      currentTime: 0,
      totalDuration: 3500,
      loopCount: 0,
      tlState: 'idle',

      seekValue: 0,

      callbackFired: [false, false, false, false],
      logLines: [],

      methodRows: [
        { name: 'add(targets, params, position)', desc: '在指定时间位置添加动画或回调' },
        { name: 'play()', desc: '开始或恢复播放时间轴' },
        { name: 'pause()', desc: '暂停时间轴' },
        { name: 'restart()', desc: '从头重新播放' },
        { name: 'seek(time)', desc: '跳转到指定时间位置（毫秒）' },
        { name: 'kill()', desc: '停止并销毁时间轴实例' }
      ],

      positionRows: [
        { type: '500', desc: '绝对时间（毫秒）' },
        { type: "'+=500'", desc: '前一个元素结束后延迟 500ms' },
        { type: "'-=250'", desc: '前一个元素结束前 250ms 开始（重叠）' },
        { type: "0", desc: '时间轴起点，与第一个动画同时开始' },
        { type: "undefined", desc: '省略时按顺序自动衔接' }
      ]
    };
  },
  computed: {
    stateText() {
      return {
        idle: '就绪',
        playing: '播放中',
        paused: '已暂停',
        completed: '已完成'
      }[this.tlState] || '就绪';
    },
    stateColor() {
      return {
        idle: '#909399',
        playing: '#67c23a',
        paused: '#e6a23c',
        completed: '#409eff'
      }[this.tlState] || '#909399';
    },
    progressPercent() {
      if (!this.totalDuration) return 0;
      return Math.max(0, Math.min(100, (this.currentTime / this.totalDuration) * 100));
    },
    progressColor() {
      if (this.tlState === 'paused') return '#e6a23c';
      if (this.params.direction === 'alternate' && this.loopCount % 2 === 1) return '#f56c6c';
      return '#409eff';
    }
  },
  mounted() {
    this.$nextTick(() => {
      this.initTimeline();
      this.initRelativeTimeline();
    });
  },
  beforeDestroy() {
    this.destroyTimeline();
  },
  methods: {
    initTimeline() {
      this.destroyTimeline();
      this.currentTime = 0;
      this.loopCount = 0;
      this.seekValue = 0;

      if (typeof createTimeline !== 'function') {
        this.$message.error('createTimeline 未加载，请检查 anime.js 是否引入');
        this.tlState = 'idle';
        return;
      }

      const direction = this.params.direction || undefined;
      const opts = {
        duration: this.params.duration,
        loop: this.params.loop,
        easing: this.params.easing
      };
      if (direction) opts.direction = direction;

      try {
        this.tl = anime.timeline ? anime.timeline(opts) : createTimeline(opts);

        this.tl.add('.box1', { translateX: 250 }, 500);
        this.tl.add('.box2', { translateX: 250 }, '-=500');
        this.tl.add('.box3', { translateX: 250, rotate: '1turn' }, 0);
        this.tl.add(() => {
          this.$message.success('时间轴回调触发！');
        }, 2000);

        this.totalDuration = (this.params.duration * 2) + 1000;

        this.tl.addEventListener?.('begin', () => {
          this.tlState = 'playing';
        });
        this.tl.addEventListener?.('update', (e) => {
          this.currentTime = e.detail?.currentTime ?? 0;
          this.seekValue = this.currentTime;
        });
        this.tl.addEventListener?.('loop', (e) => {
          this.loopCount++;
        });
        this.tl.addEventListener?.('complete', () => {
          this.tlState = 'completed';
        });

        this.tlState = 'playing';
      } catch (e) {
        console.error('[Timeline] 初始化失败:', e);
        this.tlState = 'idle';
      }
    },

    initRelativeTimeline() {
      if (this.relTl && typeof this.relTl.kill === 'function') {
        this.relTl.kill();
      }
      try {
        this.relTl = anime.timeline
          ? anime.timeline({ duration: 600, loop: true, direction: 'alternate' })
          : createTimeline({ duration: 600, loop: true, direction: 'alternate' });
        this.relTl.add('.circle1', { translateY: -30 }, 0);
        this.relTl.add('.circle2', { translateY: -30 }, '+=500');
        this.relTl.add('.circle3', { translateY: -30 }, '-=250');
        this.relTl.add('.circle4', { translateY: -30 }, 1500);
      } catch (e) {
        console.error('[Relative Timeline] 初始化失败:', e);
      }
    },

    playRelDemo() {
      if (this.relTl && typeof this.relTl.play === 'function') {
        this.relTl.play();
      }
    },
    restartRelDemo() {
      if (this.relTl && typeof this.relTl.restart === 'function') {
        this.relTl.restart();
      }
    },
    pauseRelDemo() {
      if (this.relTl && typeof this.relTl.pause === 'function') {
        this.relTl.pause();
      }
    },

    playCbDemo() {
      if (this.cbTl && typeof this.cbTl.kill === 'function') {
        this.cbTl.kill();
      }
      this.callbackFired = [false, false, false, false];
      this.cbTl = anime.timeline
        ? anime.timeline({ duration: 500 })
        : createTimeline({ duration: 500 });

      this.cbTl.add(() => {
        this.callbackFired.splice(0, 1, true);
        this.pushLog('onBegin 触发');
      }, 500);

      this.cbTl.add(() => {
        this.callbackFired.splice(1, 1, true);
        this.pushLog('动画进行中 (1500ms)');
      }, 1500);

      this.cbTl.add('.circle-cb', { scale: 1.2, duration: 300 }, 1500);

      this.cbTl.add(() => {
        this.callbackFired.splice(2, 1, true);
        this.pushLog('中间回调 (2500ms)');
      }, 2500);

      this.cbTl.add(() => {
        this.callbackFired.splice(3, 1, true);
        this.pushLog('onComplete 触发 (3500ms)');
      }, 3500);

      this.cbTl.play();
    },
    restartCbDemo() {
      this.playCbDemo();
    },
    clearLog() {
      this.logLines = [];
    },
    pushLog(msg) {
      this.logLines.push({ time: Date.now() % 100000, msg });
      if (this.logLines.length > 50) this.logLines.shift();
    },

    destroyTimeline() {
      if (this.tl) {
        try {
          if (typeof this.tl.kill === 'function') {
            this.tl.kill();
          } else if (typeof this.tl.pause === 'function') {
            this.tl.pause();
          }
        } catch (e) {
          // ignore
        }
        this.tl = null;
      }
      if (this.relTl) {
        try {
          if (typeof this.relTl.kill === 'function') this.relTl.kill();
        } catch (e) {
          // ignore
        }
        this.relTl = null;
      }
      if (this.cbTl) {
        try {
          if (typeof this.cbTl.kill === 'function') this.cbTl.kill();
        } catch (e) {
          // ignore
        }
        this.cbTl = null;
      }
    },

    rebuildTimeline() {
      this.initTimeline();
    },

    onLoopModeChange(val) {
      this.params.loop = val;
      this.initTimeline();
    },

    onDirectionChange(val) {
      this.params.direction = val;
      this.initTimeline();
    },

    onSeek(val) {
      if (this.tl && typeof this.tl.seek === 'function') {
        try {
          this.tl.seek(val);
          this.currentTime = val;
        } catch (e) {
          console.warn('[Timeline] seek 失败:', e);
        }
      }
    },

    play() {
      if (!this.tl) return;
      try {
        this.tl.play();
        this.tlState = 'playing';
      } catch (e) {
        this.$message.error('play() 失败: ' + (e.message || e));
      }
    },

    pause() {
      if (!this.tl) return;
      try {
        this.tl.pause();
        this.tlState = 'paused';
      } catch (e) {
        this.$message.error('pause() 失败: ' + (e.message || e));
      }
    },

    restart() {
      if (!this.tl) {
        this.initTimeline();
        return;
      }
      try {
        this.tl.restart();
        this.tlState = 'playing';
      } catch (e) {
        this.$message.error('restart() 失败: ' + (e.message || e));
      }
    },

    seekForward() {
      if (!this.tl) return;
      try {
        const next = Math.min(this.totalDuration, this.currentTime + 100);
        this.tl.seek(next);
        this.currentTime = next;
      } catch (e) {
        this.$message.error('seek() 失败: ' + (e.message || e));
      }
    },

    kill() {
      if (!this.tl) return;
      try {
        this.tl.kill();
        this.tlState = 'idle';
        this.$message.info('时间轴已销毁 (kill)');
      } catch (e) {
        this.$message.error('kill() 失败: ' + (e.message || e));
      }
    },

    copyCode() {
      const codeMap = {
        basic: `import anime, { createTimeline } from '@/utils/anime';

// 方式一：使用 createTimeline 包装函数
const tl = createTimeline({
  duration: 750,
  loop: true,
  direction: 'alternate'
});

// 方式二：直接调用 anime.timeline()
const tl2 = anime.timeline({
  duration: 750,
  loop: true,
  direction: 'alternate'
});

// 绝对时间 (ms)
tl.add('.box', { translateX: 250 }, 500);

// 相对前一个结束时间偏移
tl.add('.box2', { translateX: 250 }, '-=500');

// 与第一个同时开始
tl.add('.box3', { translateX: 250, rotate: '1turn' }, 0);

// 回调
tl.add(() => console.log('done'), 2000);

tl.play();`,
        relative: `// 绝对时间
tl.add('.circle1', { translateX: 100 }, 0);

// 前一个结束后再延迟 500ms
tl.add('.circle2', { translateX: 100 }, '+=500');

// 与前一个元素结束前 250ms 重叠
tl.add('.circle3', { translateX: 100 }, '-=250');

// 指定绝对时间
tl.add('.circle4', { translateX: 100 }, 1500);`,
        control: `const tl = anime.timeline({
  duration: 750,
  loop: true
});

tl.add('.box', { translateX: 250 });

// 方法
tl.play();      // 开始/恢复播放
tl.pause();     // 暂停
tl.restart();   // 从头重新播放
tl.seek(500);   // 跳转到 500ms 位置
tl.kill();      // 停止并销毁

// 属性
tl.currentTime; // 当前时间
tl.duration;    // 总时长
tl.playbackRate;// 播放速率`
      };

      const text = codeMap[this.activeTab] || '';
      const el = document.createElement('textarea');
      el.value = text;
      document.body.appendChild(el);
      el.select();
      try {
        document.execCommand('copy');
        this.$message.success('代码已复制到剪贴板');
      } catch (e) {
        this.$message.error('复制失败');
      }
      document.body.removeChild(el);
    },

    openDocs() {
      window.open('https://animejs.com/documentation/timeline', '_blank');
    }
  }
};
</script>

<style scoped>
.animejs-timeline-container {
  padding: 20px;
}

.page-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
  padding: 16px 20px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 10px;
  color: white;
}

.page-header h2 {
  margin: 0;
  color: white;
  font-size: 22px;
}

.header-left {
  display: flex;
  align-items: center;
  gap: 8px;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.info-content p {
  line-height: 1.8;
  color: #606266;
  font-size: 13px;
}

.info-content code {
  background: #f5f7fa;
  padding: 2px 6px;
  border-radius: 3px;
  color: #e6a23c;
  font-size: 12px;
}

.info-content h4 {
  margin: 16px 0 8px;
  font-size: 14px;
  color: #303133;
}

.control-list {
  padding: 4px 0;
}

.control-item {
  margin-bottom: 18px;
}

.control-label {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8px;
  color: #606266;
  font-size: 14px;
}

.demo-stage {
  padding: 20px;
  background: #f5f7fa;
  border-radius: 8px;
}

.stats-bar {
  display: flex;
  justify-content: space-around;
}

.stat-item {
  text-align: center;
}

.stat-label {
  display: block;
  font-size: 12px;
  color: #909399;
  margin-bottom: 4px;
}

.stat-value {
  display: block;
  font-size: 22px;
  font-weight: bold;
  color: #303133;
}

.stat-value small {
  font-size: 12px;
  color: #909399;
  font-weight: normal;
}

.progress-row {
  display: flex;
  align-items: center;
  gap: 12px;
  margin: 16px 0;
}

.progress-label {
  color: #606266;
  font-size: 13px;
  white-space: nowrap;
}

.progress-value {
  color: #409eff;
  font-size: 13px;
  font-weight: bold;
  min-width: 60px;
  text-align: right;
}

.shape-stage {
  height: 180px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 8px;
  display: flex;
  align-items: center;
  padding: 0 30px;
  overflow: hidden;
}

.shape-stage.alt-stage {
  background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
}

.shape-row {
  display: flex;
  align-items: center;
  gap: 16px;
  will-change: transform;
}

.shape {
  will-change: transform;
  flex-shrink: 0;
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  font-weight: bold;
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.3);
}

.box {
  width: 80px;
  height: 80px;
  border-radius: 8px;
}

.box1 {
  background: #409eff;
}

.box2 {
  background: #67c23a;
}

.box3 {
  background: #e6a23c;
  border-radius: 50%;
}

.circle {
  width: 60px;
  height: 60px;
  border-radius: 50%;
}

.circle1 {
  background: #f5576c;
}

.circle2 {
  background: #4facfe;
}

.circle3 {
  background: #43e97b;
}

.circle4 {
  background: #fa709a;
}

.legend-row {
  display: flex;
  gap: 12px;
  justify-content: center;
  margin-top: 12px;
  flex-wrap: wrap;
}

.demo-controls {
  margin-top: 16px;
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 8px;
}

.inline-controls {
  margin-top: 12px;
  display: flex;
  gap: 8px;
  justify-content: flex-end;
}

.seek-control {
  margin-top: 16px;
  display: flex;
  align-items: center;
  padding: 12px;
  background: #f5f7fa;
  border-radius: 6px;
}

.demo-desc {
  line-height: 1.8;
  color: #606266;
  font-size: 13px;
  margin: 0 0 12px;
}

.demo-desc code {
  background: #ecf5ff;
  padding: 1px 6px;
  border-radius: 3px;
  color: #409eff;
  font-size: 12px;
}

.callback-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 12px;
  margin-bottom: 16px;
}

.callback-item {
  padding: 16px 12px;
  background: #fff;
  border: 2px solid #e4e7ed;
  border-radius: 8px;
  text-align: center;
  transition: all 0.3s;
  opacity: 0.6;
}

.callback-item.active {
  border-color: #67c23a;
  background: linear-gradient(135deg, #e8f8ef 0%, #d4f0e2 100%);
  opacity: 1;
  transform: scale(1.05);
  box-shadow: 0 4px 12px rgba(103, 194, 58, 0.25);
}

.cb-time {
  display: block;
  font-size: 12px;
  color: #909399;
  margin-bottom: 4px;
}

.cb-label {
  display: block;
  font-size: 13px;
  color: #303133;
  font-weight: 500;
}

.log-panel {
  background: #1e1e1e;
  border-radius: 6px;
  overflow: hidden;
}

.log-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 8px 12px;
  background: #2d2d2d;
  color: #ccc;
  font-size: 13px;
}

.log-body {
  padding: 8px 12px;
  max-height: 140px;
  overflow-y: auto;
  font-family: 'Monaco', 'Menlo', 'Courier New', monospace;
  font-size: 12px;
}

.log-line {
  padding: 2px 0;
  color: #d4d4d4;
}

.log-time {
  color: #569cd6;
  margin-right: 8px;
}

.log-msg {
  color: #ce9178;
}

.log-empty {
  color: #666;
  font-style: italic;
}

.code-block {
  background: #282c34;
  color: #abb2bf;
  padding: 16px;
  border-radius: 8px;
  overflow-x: auto;
  font-family: 'Monaco', 'Menlo', 'Courier New', monospace;
  font-size: 13px;
  line-height: 1.5;
  white-space: pre-wrap;
  margin: 0;
}

.code-block code {
  background: transparent;
  color: inherit;
  padding: 0;
}
</style>
