<template>
  <div class="animejs-timer-container">
    <div class="page-header">
      <div class="header-left">
        <h2>Timer 计时器</h2>
        <el-tag size="medium" type="danger">核心功能</el-tag>
        <el-tag size="medium" type="success">createTimer</el-tag>
      </div>
      <el-button type="text" @click="openDocs">
        <i class="el-icon-link"></i> 官方文档
      </el-button>
    </div>

    <el-row :gutter="20">
      <!-- 左侧说明 & 参数控制 -->
      <el-col :span="10">
        <el-card shadow="hover">
          <div slot="header" class="card-header">
            <span>API 参数</span>
            <el-tag size="mini" type="info">createTimer</el-tag>
          </div>
          <el-table :data="paramRows" border size="mini">
            <el-table-column prop="name" label="参数" width="120">
              <template slot-scope="scope">
                <code>{{ scope.row.name }}</code>
              </template>
            </el-table-column>
            <el-table-column prop="type" label="类型" width="110" />
            <el-table-column prop="desc" label="说明" />
          </el-table>
        </el-card>

        <el-card shadow="hover" style="margin-top: 16px;">
          <div slot="header" class="card-header">
            <span>参数控制</span>
            <el-button size="mini" type="text" @click="resetParams">重置</el-button>
          </div>

          <div class="control-item">
            <div class="control-label">
              <span>duration</span>
              <el-tag size="mini">{{ params.duration }}ms</el-tag>
            </div>
            <el-slider v-model="params.duration" :min="100" :max="5000" :step="100" @change="onParamChange" />
          </div>

          <div class="control-item">
            <div class="control-label">
              <span>loop</span>
              <el-tag size="mini">{{ params.loop === true ? 'true (无限)' : params.loop }}</el-tag>
            </div>
            <el-radio-group v-model="loopMode" @change="onLoopModeChange">
              <el-radio :label="true">无限循环</el-radio>
              <el-radio :label="false">不循环</el-radio>
              <el-radio :label="2">2 次</el-radio>
              <el-radio :label="5">5 次</el-radio>
              <el-radio :label="10">10 次</el-radio>
            </el-radio-group>
          </div>

          <div class="control-item">
            <div class="control-label">
              <span>delay</span>
              <el-tag size="mini">{{ params.delay }}ms</el-tag>
            </div>
            <el-slider v-model="params.delay" :min="0" :max="3000" :step="100" @change="onParamChange" />
          </div>

          <div class="control-item checkbox-group">
            <el-checkbox v-model="params.autoplay" @change="onParamChange">autoplay（自动播放）</el-checkbox>
          </div>
        </el-card>

        <el-card shadow="hover" style="margin-top: 16px;">
          <div slot="header">可用方法</div>
          <el-table :data="methodRows" border size="mini">
            <el-table-column prop="name" label="方法" width="110">
              <template slot-scope="scope">
                <code>{{ scope.row.name }}</code>
              </template>
            </el-table-column>
            <el-table-column prop="desc" label="说明" />
          </el-table>
        </el-card>
      </el-col>

      <!-- 右侧演示区 -->
      <el-col :span="14">
        <el-card shadow="hover">
          <div slot="header" class="card-header">
            <span>实时演示</span>
            <el-tag :type="timerStateTagType" size="small">{{ timerStateText }}</el-tag>
          </div>

          <div class="demo-stage">
            <div class="stats-bar">
              <div class="stat-item">
                <span class="stat-label">currentTime</span>
                <span class="stat-value">{{ currentTime.toFixed(0) }} <small>ms</small></span>
              </div>
              <div class="stat-item">
                <span class="stat-label">loopCount</span>
                <span class="stat-value">{{ loopCount }}</span>
              </div>
              <div class="stat-item">
                <span class="stat-label">Progress</span>
                <span class="stat-value">{{ progressPercent.toFixed(1) }}%</span>
              </div>
            </div>

            <el-progress
              :percentage="progressPercent"
              :color="progressColor"
              :stroke-width="16"
              style="margin: 20px 0;"
            />

            <div class="box-stage">
              <div class="animated-box" :style="boxStyle"></div>
            </div>
          </div>

          <div class="demo-controls">
            <el-button type="primary" icon="el-icon-video-play" @click="play">play()</el-button>
            <el-button icon="el-icon-video-pause" @click="pause">pause()</el-button>
            <el-button icon="el-icon-refresh" @click="restart">restart()</el-button>
            <el-button icon="el-icon-close" @click="reset">reset()</el-button>
          </div>

          <div class="callback-stats">
            <el-tag size="small" type="info">onBegin: {{ onBeginCount }}</el-tag>
            <el-tag size="small" type="success">onUpdate: {{ onUpdateCount }}</el-tag>
            <el-tag size="small" type="warning">onLoop: {{ onLoopCount }}</el-tag>
            <el-tag size="small" type="danger">onPause: {{ onPauseCount }}</el-tag>
            <el-tag size="small">onComplete: {{ onCompleteCount }}</el-tag>
          </div>
        </el-card>

        <el-card shadow="hover" style="margin-top: 16px;">
          <div slot="header" class="card-header">
            <span>代码示例</span>
            <el-button size="mini" type="text" icon="el-icon-document-copy" @click="copyCode">复制</el-button>
          </div>
          <pre class="code-block"><code>{{ fullCode }}</code></pre>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<script>
import { createTimer } from '@/utils/anime';

const DEFAULT_PARAMS = {
  duration: 2000,
  loop: true,
  delay: 300,
  autoplay: true
};

export default {
  name: 'AnimeJsTimer',
  data() {
    return {
      params: { ...DEFAULT_PARAMS },
      loopMode: true,

      timer: null,
      timerState: 'idle',

      currentTime: 0,
      loopCount: 0,
      onBeginCount: 0,
      onUpdateCount: 0,
      onLoopCount: 0,
      onPauseCount: 0,
      onCompleteCount: 0
    };
  },
  computed: {
    paramRows() {
      return [
        { name: 'duration', type: 'number', desc: '计时器单次运行的持续时间（毫秒）' },
        { name: 'loop', type: 'number | boolean', desc: '循环次数，true 表示无限循环' },
        { name: 'delay', type: 'number', desc: '开始前的延迟时间（毫秒）' },
        { name: 'autoplay', type: 'boolean', desc: '是否自动启动计时器' },
        { name: 'onUpdate(self)', type: 'function', desc: '每一帧更新回调' },
        { name: 'onLoop(self)', type: 'function', desc: '每次循环触发回调' },
        { name: 'onComplete(self)', type: 'function', desc: '完成时回调' },
        { name: 'onBegin(self)', type: 'function', desc: '开始时回调' },
        { name: 'onPause(self)', type: 'function', desc: '暂停时回调' }
      ];
    },
    methodRows() {
      return [
        { name: 'play()', desc: '启动计时器' },
        { name: 'pause()', desc: '暂停计时器' },
        { name: 'restart()', desc: '重启计时器（重置并播放）' },
        { name: 'reset()', desc: '重置计时器（停止并清零）' }
      ];
    },
    timerStateText() {
      return {
        idle: '就绪',
        playing: '播放中',
        paused: '已暂停',
        completed: '已完成'
      }[this.timerState] || '就绪';
    },
    timerStateTagType() {
      return {
        idle: 'info',
        playing: 'success',
        paused: 'warning',
        completed: 'info'
      }[this.timerState] || 'info';
    },
    progressPercent() {
      if (!this.params.duration) return 0;
      const t = Math.max(0, this.currentTime);
      return Math.min(100, (t / this.params.duration) * 100);
    },
    progressColor() {
      if (this.timerState === 'paused') return '#e6a23c';
      if (this.timerState === 'completed') return '#67c23a';
      return '#409eff';
    },
    boxStyle() {
      const p = this.progressPercent / 100;
      const hue = 220 - p * 200;
      const scale = 0.6 + p * 0.5;
      return {
        transform: `translateX(${p * 280}px) scale(${scale})`,
        background: `linear-gradient(135deg, hsl(${hue}, 80%, 60%) 0%, hsl(${hue + 40}, 80%, 50%) 100%)`
      };
    },
    fullCode() {
      return `import { createTimer } from '@/utils/anime';

const timer = createTimer({
  duration: ${this.params.duration},
  loop: ${JSON.stringify(this.params.loop)},
  delay: ${this.params.delay},
  autoplay: ${this.params.autoplay},
  onBegin: (self) => {
    console.log('onBegin', self.currentTime);
  },
  onUpdate: (self) => {
    console.log('onUpdate', self.currentTime);
  },
  onLoop: (self) => {
    console.log('onLoop', self._currentIteration);
  },
  onPause: (self) => {
    console.log('onPause');
  },
  onComplete: (self) => {
    console.log('onComplete');
  }
});

// 方法调用
timer.play();       // 开始播放
timer.pause();      // 暂停
timer.restart();    // 重启
timer.reset();      // 重置`;
    }
  },
  mounted() {
    this.$nextTick(() => {
      this.initTimer();
    });
  },
  beforeDestroy() {
    this.destroyTimer();
  },
  methods: {
    initTimer() {
      this.destroyTimer();
      this.currentTime = 0;
      this.loopCount = 0;
      this.onBeginCount = 0;
      this.onUpdateCount = 0;
      this.onLoopCount = 0;
      this.onPauseCount = 0;
      this.onCompleteCount = 0;

      if (typeof createTimer !== 'function') {
        this.$message.error('createTimer 未加载，请检查 anime 工具模块');
        this.timerState = 'idle';
        return;
      }

      try {
        this.timer = createTimer({
          duration: this.params.duration,
          loop: this.params.loop,
          delay: this.params.delay,
          autoplay: this.params.autoplay,
          onBegin: self => {
            this.onBeginCount++;
            this.timerState = 'playing';
          },
          onUpdate: self => {
            this.currentTime = self.currentTime || 0;
            this.loopCount = typeof self._currentIteration !== 'undefined'
              ? self._currentIteration
              : this.loopCount;
            this.onUpdateCount++;
          },
          onLoop: self => {
            this.onLoopCount++;
            this.loopCount = typeof self._currentIteration !== 'undefined'
              ? self._currentIteration
              : this.onLoopCount;
          },
          onPause: () => {
            this.onPauseCount++;
            this.timerState = 'paused';
          },
          onComplete: () => {
            this.onCompleteCount++;
            this.timerState = 'completed';
          }
        });

        this.timerState = this.params.autoplay ? 'playing' : 'idle';
      } catch (e) {
        console.error('[Timer] 初始化失败:', e);
        this.$message.error('Timer 初始化失败: ' + (e.message || e));
        this.timerState = 'idle';
      }
    },
    destroyTimer() {
      if (this.timer) {
        try {
          if (typeof this.timer.reset === 'function') {
            this.timer.reset();
          } else if (typeof this.timer.pause === 'function') {
            this.timer.pause();
          }
        } catch (e) {
          // ignore
        }
        this.timer = null;
      }
    },
    onParamChange() {
      this.initTimer();
    },
    onLoopModeChange(val) {
      this.params.loop = val;
      this.initTimer();
    },
    resetParams() {
      this.params = { ...DEFAULT_PARAMS };
      this.loopMode = true;
      this.initTimer();
    },
    play() {
      if (!this.timer) return;
      try {
        this.timer.play();
        this.timerState = 'playing';
      } catch (e) {
        this.$message.error('play() 失败: ' + (e.message || e));
      }
    },
    pause() {
      if (!this.timer) return;
      try {
        this.timer.pause();
        this.timerState = 'paused';
      } catch (e) {
        this.$message.error('pause() 失败: ' + (e.message || e));
      }
    },
    restart() {
      if (!this.timer) {
        this.initTimer();
        return;
      }
      try {
        this.timer.restart();
        this.timerState = 'playing';
      } catch (e) {
        this.$message.error('restart() 失败: ' + (e.message || e));
      }
    },
    reset() {
      if (!this.timer) return;
      try {
        this.timer.reset();
        this.currentTime = 0;
        this.loopCount = 0;
        this.onBeginCount = 0;
        this.onUpdateCount = 0;
        this.onLoopCount = 0;
        this.onPauseCount = 0;
        this.onCompleteCount = 0;
        this.timerState = 'idle';
      } catch (e) {
        this.$message.error('reset() 失败: ' + (e.message || e));
      }
    },
    copyCode() {
      const el = document.createElement('textarea');
      el.value = this.fullCode;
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
      window.open('https://animejs.com/documentation/timer', '_blank');
    }
  }
};
</script>

<style scoped>
.animejs-timer-container {
  padding: 20px;
}

.page-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
  padding: 16px 20px;
  background: linear-gradient(135deg, #f5af19 0%, #f12711 100%);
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

.checkbox-group {
  display: flex;
  gap: 16px;
  padding-top: 8px;
}

.demo-stage {
  padding: 24px;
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

.box-stage {
  height: 120px;
  position: relative;
  display: flex;
  align-items: center;
  padding: 0 20px;
}

.animated-box {
  width: 60px;
  height: 60px;
  border-radius: 8px;
  transition: none;
}

.demo-controls {
  margin-top: 16px;
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 8px;
}

.callback-stats {
  margin-top: 16px;
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 8px;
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
