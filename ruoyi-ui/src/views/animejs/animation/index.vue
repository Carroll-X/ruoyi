<template>
  <div class="animejs-animation-container">
    <el-row :gutter="20">
      <el-col :span="8">
        <el-card class="info-card" shadow="hover">
          <div slot="header" class="card-header">
            <span>anime() 核心 Animation API</span>
            <el-tag size="mini" type="success">v3.x</el-tag>
          </div>
          <div class="content">
            <p class="lead">
              <code>anime({ targets, properties, options })</code> 是 Anime.js 3.x 的核心函数，
              通过一个配置对象即可创建复杂的动画效果。
              支持 CSS 属性、CSS transforms、JS 对象属性等可动画属性。
            </p>

            <h3>Targets 类型</h3>
            <el-table :data="targetTypes" size="mini" border stripe>
              <el-table-column prop="type" label="类型" width="130">
                <template slot-scope="{ row }"><code>{{ row.type }}</code></template>
              </el-table-column>
              <el-table-column prop="example" label="示例">
                <template slot-scope="{ row }"><code>{{ row.example }}</code></template>
              </el-table-column>
            </el-table>

            <h3>CSS Transforms</h3>
            <el-descriptions :column="1" border size="small">
              <el-descriptions-item label="位移">
                <code>translateX, translateY, translateZ</code>
              </el-descriptions-item>
              <el-descriptions-item label="旋转">
                <code>rotate, rotateX, rotateY</code>
              </el-descriptions-item>
              <el-descriptions-item label="缩放">
                <code>scale, scaleX, scaleY</code>
              </el-descriptions-item>
              <el-descriptions-item label="倾斜">
                <code>skewX, skewY</code>
              </el-descriptions-item>
            </el-descriptions>

            <h3>单位支持</h3>
            <el-tag
              v-for="v in unitTypes"
              :key="v"
              size="mini"
              effect="plain"
              class="value-tag"
            >{{ v }}</el-tag>
          </div>
        </el-card>

        <el-card class="control-card" shadow="hover" style="margin-top: 20px;">
          <div slot="header" class="card-header">
            <span>播放参数控制面板</span>
            <el-tag size="mini" type="info">Playback</el-tag>
          </div>
          <div class="control-content">
            <div class="control-item">
              <label>Duration (ms)</label>
              <el-slider v-model="params.duration" :min="100" :max="3000" :step="100" show-input />
            </div>
            <div class="control-item">
              <label>Delay (ms)</label>
              <el-slider v-model="params.delay" :min="0" :max="2000" :step="50" show-input />
            </div>
            <div class="control-item">
              <label>Stagger (ms)</label>
              <el-slider v-model="params.stagger" :min="0" :max="500" :step="10" show-input />
            </div>
            <div class="control-item">
              <label>Loop</label>
              <el-switch v-model="params.loop" />
            </div>
            <div class="control-item">
              <label>Direction</label>
              <el-select v-model="params.direction" size="small">
                <el-option label="normal" value="normal" />
                <el-option label="alternate" value="alternate" />
                <el-option label="reverse" value="reverse" />
              </el-select>
            </div>
            <div class="control-item">
              <label>Easing</label>
              <el-select v-model="params.easing" size="small">
                <el-option
                  v-for="e in easingOptions"
                  :key="e"
                  :label="e"
                  :value="e"
                />
              </el-select>
            </div>
          </div>
        </el-card>
      </el-col>

      <el-col :span="16">
        <el-card class="demo-card" shadow="hover">
          <div slot="header" class="card-header">
            <span>功能演示 · v3.x 完整 API</span>
          </div>
          <el-tabs v-model="activeTab">
            <el-tab-pane label="基础动画" name="basic">
              <div class="demo-section">
                <div class="demo-description">
                  <p>演示基础 CSS transform 动画：<code>translateX</code> 位移、<code>rotate</code> 旋转、<code>scale</code> 缩放。</p>
                </div>
                <div class="demo-box">
                  <div class="basic-area">
                    <div class="basic-row">
                      <span class="label">位移 translateX</span>
                      <div class="basic-box" ref="translateBox"></div>
                    </div>
                    <div class="basic-row">
                      <span class="label">旋转 rotate</span>
                      <div class="basic-box" ref="rotateBox"></div>
                    </div>
                    <div class="basic-row">
                      <span class="label">缩放 scale</span>
                      <div class="basic-box" ref="scaleBox"></div>
                    </div>
                    <div class="basic-row">
                      <span class="label">倾斜 skewX</span>
                      <div class="basic-box" ref="skewBox"></div>
                    </div>
                  </div>
                  <div class="button-group">
                    <el-button size="small" type="primary" @click="playBasicDemo">执行动画</el-button>
                    <el-button size="small" @click="resetBasicDemo">重置</el-button>
                  </div>
                </div>
                <div class="code-snippet">
                  <pre><code>anime({
  targets: '.box',
  translateX: 250,
  rotate: '1turn',
  scale: 1.5,
  duration: 1000,
  easing: 'easeInOutQuad',
  loop: true,
  direction: 'alternate'
});</code></pre>
                </div>
              </div>
            </el-tab-pane>

            <el-tab-pane label="关键帧动画" name="keyframes">
              <div class="demo-section">
                <div class="demo-description">
                  <p>使用 <code>keyframes</code> 数组定义多段关键帧动画，每个关键帧可指定 <code>duration</code>、<code>easing</code> 等属性。</p>
                </div>
                <div class="demo-box">
                  <div class="keyframe-area">
                    <div class="keyframe-box" ref="keyframeBox"></div>
                  </div>
                  <div class="button-group">
                    <el-button size="small" type="primary" @click="playKeyframesDemo">执行动画</el-button>
                    <el-button size="small" @click="resetKeyframesDemo">重置</el-button>
                  </div>
                </div>
                <div class="code-snippet">
                  <pre><code>anime({
  targets: '.keyframe-box',
  keyframes: [
    { translateX: 0, translateY: 0, rotate: 0, duration: 0 },
    { translateX: 200, translateY: -80, rotate: 90, duration: 500, easing: 'easeOutQuad' },
    { translateX: 200, translateY: 80, rotate: 180, duration: 500, easing: 'easeInOutQuad' },
    { translateX: 0, translateY: 0, rotate: 360, duration: 500, easing: 'easeInQuad' }
  ],
  loop: true,
  direction: 'alternate'
});</code></pre>
                </div>
              </div>
            </el-tab-pane>

            <el-tab-pane label="Stagger 交错" name="stagger">
              <div class="demo-section">
                <div class="demo-description">
                  <p>使用 <code>anime.stagger()</code> 实现交错延迟效果，支持固定值和范围随机两种模式。</p>
                </div>
                <div class="demo-box">
                  <div class="stagger-area">
                    <div
                      v-for="i in 8"
                      :key="i"
                      class="stagger-box"
                      :ref="'staggerBox' + i"
                    ></div>
                  </div>
                  <div class="button-group">
                    <el-button size="small" type="primary" @click="playStaggerDemo">固定间隔</el-button>
                    <el-button size="small" type="success" @click="playStaggerRandomDemo">随机间隔</el-button>
                    <el-button size="small" @click="resetStaggerDemo">重置</el-button>
                  </div>
                </div>
                <div class="code-snippet">
                  <pre><code>anime({
  targets: '.stagger-box',
  translateX: 200,
  rotate: '1turn',
  delay: anime.stagger(100),
  duration: 1500,
  easing: 'easeInOutQuad',
  loop: true,
  direction: 'alternate'
});

// 随机间隔
delay: anime.stagger([50, 300])</code></pre>
                </div>
              </div>
            </el-tab-pane>

            <el-tab-pane label="回调函数" name="callbacks">
              <div class="demo-section">
                <div class="demo-description">
                  <p>v3.x 提供 <code>begin</code>、<code>update</code>、<code>complete</code>、<code>loopChange</code> 四种回调函数。</p>
                </div>
                <div class="demo-box">
                  <div class="callback-area">
                    <div class="callback-box" ref="callbackBox"></div>
                  </div>
                  <div class="callback-display">
                    <div>begin: <el-tag size="mini" :type="callbacks.begin ? 'success' : 'info'">{{ callbacks.begin ? '触发' : '未触发' }}</el-tag></div>
                    <div>update 进度: <strong>{{ updateProgress }}%</strong></div>
                    <div>complete: <el-tag size="mini" :type="callbacks.complete ? 'success' : 'info'">{{ callbacks.complete ? '触发' : '未触发' }}</el-tag></div>
                    <div>loopChange 次数: <strong>{{ loopCount }}</strong></div>
                  </div>
                  <div class="button-group">
                    <el-button size="small" type="primary" @click="playCallbacksDemo">执行动画</el-button>
                    <el-button size="small" @click="resetCallbacksDemo">重置</el-button>
                  </div>
                </div>
                <div class="code-snippet">
                  <pre><code>anime({
  targets: '.callback-box',
  translateX: 250,
  rotate: '1turn',
  duration: 2000,
  loop: true,
  direction: 'alternate',
  begin: function(anim) {
    console.log('动画开始');
  },
  update: function(anim) {
    console.log('进度:', anim.progress);
  },
  complete: function(anim) {
    console.log('动画完成');
  },
  loopChange: function(anim) {
    console.log('循环次数:', anim.loopCount);
  }
});</code></pre>
                </div>
              </div>
            </el-tab-pane>

            <el-tab-pane label="播放控制" name="playback">
              <div class="demo-section">
                <div class="demo-description">
                  <p>动画实例方法：<code>play()</code>、<code>pause()</code>、<code>restart()</code>、<code>seek()</code>、<code>reverse()</code>、<code>kill()</code>。</p>
                </div>
                <div class="demo-box">
                  <div class="playback-area">
                    <div class="playback-box" ref="playbackBox"></div>
                  </div>
                  <div class="playback-controls">
                    <el-button size="small" type="primary" @click="playPlaybackDemo">play()</el-button>
                    <el-button size="small" @click="pausePlaybackDemo">pause()</el-button>
                    <el-button size="small" @click="restartPlaybackDemo">restart()</el-button>
                    <el-button size="small" @click="seekPlaybackDemo">seek(1000ms)</el-button>
                    <el-button size="small" @click="reversePlaybackDemo">reverse()</el-button>
                    <el-button size="small" type="danger" @click="killPlaybackDemo">kill()</el-button>
                  </div>
                  <div class="seek-slider">
                    <span>Seek:</span>
                    <el-slider
                      v-model="seekTime"
                      :min="0"
                      :max="4000"
                      :step="100"
                      @change="onSeekChange"
                      style="flex: 1; margin: 0 12px;"
                    />
                    <span>{{ seekTime }}ms</span>
                  </div>
                  <div class="callback-display">
                    <div>状态: <el-tag size="mini" :type="isPlaying ? 'success' : 'info'">{{ isPlaying ? '播放中' : '已暂停' }}</el-tag></div>
                    <div>当前时间: <strong>{{ currentTime }}ms</strong></div>
                  </div>
                </div>
                <div class="code-snippet">
                  <pre><code>const animation = anime({
  targets: '.playback-box',
  translateX: 200,
  rotate: '1turn',
  scale: 1.3,
  duration: 2000,
  loop: true,
  direction: 'alternate'
});

animation.play();
animation.pause();
animation.restart();
animation.seek(1000);
animation.reverse();
animation.kill();</code></pre>
                </div>
              </div>
            </el-tab-pane>
          </el-tabs>
        </el-card>

        <el-card class="code-card" shadow="hover" style="margin-top: 20px;">
          <div slot="header" class="card-header">
            <span>完整 API 代码示例</span>
            <el-tag size="mini" type="info">Anime.js 3.x</el-tag>
          </div>
          <pre class="full-code"><code>import anime, { animate, stagger } from '@/utils/anime';

// ===================== 1. 基础用法 =====================
anime({
  targets: '.box',
  translateX: 250,
  translateY: '2rem',
  rotate: '1turn',
  scale: 1.5,
  skewX: '20deg',
  duration: 1000,
  easing: 'easeInOutQuad',
  loop: true,
  direction: 'alternate'
});

// ===================== 2. Targets =====================
// CSS Selector
anime({ targets: '.box', translateX: 250 });
// DOM Element
const el = document.querySelector('#my-el');
anime({ targets: el, opacity: 0.5 });
// NodeList
anime({ targets: document.querySelectorAll('.item'), translateX: 100 });
// JS Object
const obj = { value: 0 };
anime({
  targets: obj,
  value: 100,
  update: () => console.log(obj.value)
});

// ===================== 3. 单位支持 =====================
anime({
  targets: '.box',
  translateX: '250px',
  translateY: '2rem',
  rotate: '1turn',
  skewY: '180deg'
});

// ===================== 4. Keyframes =====================
anime({
  targets: '.box',
  keyframes: [
    { translateX: 0, duration: 0 },
    { translateX: 150, duration: 500, easing: 'easeOutQuad' },
    { translateX: 150, translateY: 100, duration: 500 },
    { translateX: 0, translateY: 0, duration: 500, easing: 'easeInQuad' }
  ],
  loop: true
});

// ===================== 5. Stagger =====================
anime({
  targets: '.stagger-item',
  translateX: 200,
  delay: anime.stagger(100)
});

anime({
  targets: '.stagger-item',
  translateX: 200,
  delay: anime.stagger([50, 300])
});

// ===================== 6. 回调 =====================
anime({
  targets: '.box',
  translateX: 200,
  duration: 1500,
  begin: function(anim) { console.log('开始'); },
  update: function(anim) { console.log(anim.progress); },
  complete: function(anim) { console.log('完成'); },
  loopChange: function(anim) { console.log('循环:', anim.loopCount); }
});

// ===================== 7. 播放控制 =====================
const anim = anime({
  targets: '.box',
  translateX: 200,
  duration: 2000,
  loop: true
});

anim.play();
anim.pause();
anim.restart();
anim.seek(1000);   // 跳转到 1000ms
anim.reverse();
anim.kill();</code></pre>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<script>
import anime, { animate, stagger } from '@/utils/anime';

export default {
  name: 'AnimeJsAnimation',
  data() {
    return {
      activeTab: 'basic',
      seekTime: 0,
      isPlaying: false,
      currentTime: 0,
      updateProgress: 0,
      loopCount: 0,
      callbacks: {
        begin: false,
        complete: false
      },
      params: {
        duration: 1500,
        delay: 0,
        stagger: 80,
        loop: true,
        direction: 'alternate',
        easing: 'easeInOutQuad'
      },
      targetTypes: [
        { type: 'CSS Selector', example: "'.box', '#id', '.item'" },
        { type: 'DOM Element', example: 'document.querySelector(...)' },
        { type: 'NodeList', example: 'document.querySelectorAll(...)' },
        { type: 'JS Object', example: '{ value: 0 }' }
      ],
      unitTypes: [
        '数值: 250',
        '像素: 250px',
        'Rem: 2rem',
        'Turn: 1turn',
        '度: 180deg'
      ],
      easingOptions: [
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
      ],
      basicAnim: null,
      keyframeAnim: null,
      staggerAnim: null,
      callbackAnim: null,
      playbackAnim: null
    };
  },
  beforeDestroy() {
    this.destroyAll();
  },
  methods: {
    destroyAll() {
      [
        this.basicAnim,
        this.keyframeAnim,
        this.staggerAnim,
        this.callbackAnim,
        this.playbackAnim
      ].forEach(a => { if (a && a.kill) a.kill(); });
      this.basicAnim = null;
      this.keyframeAnim = null;
      this.staggerAnim = null;
      this.callbackAnim = null;
      this.playbackAnim = null;
    },
    playBasicDemo() {
      this.resetBasicDemo();
      this.$nextTick(() => {
        const translateBox = this.$refs.translateBox;
        const rotateBox = this.$refs.rotateBox;
        const scaleBox = this.$refs.scaleBox;
        const skewBox = this.$refs.skewBox;
        if (!translateBox || !rotateBox || !scaleBox || !skewBox) return;

        anime({
          targets: translateBox,
          translateX: 250,
          duration: this.params.duration,
          delay: this.params.delay,
          easing: this.params.easing,
          loop: this.params.loop,
          direction: this.params.direction
        });

        anime({
          targets: rotateBox,
          rotate: '1turn',
          duration: this.params.duration,
          delay: this.params.delay,
          easing: this.params.easing,
          loop: this.params.loop,
          direction: this.params.direction
        });

        anime({
          targets: scaleBox,
          scale: 1.6,
          duration: this.params.duration,
          delay: this.params.delay,
          easing: this.params.easing,
          loop: this.params.loop,
          direction: this.params.direction
        });

        anime({
          targets: skewBox,
          skewX: '25deg',
          duration: this.params.duration,
          delay: this.params.delay,
          easing: this.params.easing,
          loop: this.params.loop,
          direction: this.params.direction
        });
      });
    },
    resetBasicDemo() {
      [this.$refs.translateBox, this.$refs.rotateBox, this.$refs.scaleBox, this.$refs.skewBox].forEach(box => {
        if (box) {
          anime.remove(box);
          box.style.transform = '';
        }
      });
    },
    playKeyframesDemo() {
      this.resetKeyframesDemo();
      this.$nextTick(() => {
        const box = this.$refs.keyframeBox;
        if (!box) return;
        this.keyframeAnim = anime({
          targets: box,
          keyframes: [
            { translateX: 0, translateY: 0, rotate: 0, duration: 0 },
            { translateX: 200, translateY: -80, rotate: 90, duration: 500, easing: 'easeOutQuad' },
            { translateX: 200, translateY: 80, rotate: 180, duration: 500, easing: 'easeInOutQuad' },
            { translateX: 0, translateY: 0, rotate: 360, duration: 500, easing: 'easeInQuad' }
          ],
          loop: this.params.loop,
          direction: this.params.direction
        });
      });
    },
    resetKeyframesDemo() {
      if (this.keyframeAnim) {
        this.keyframeAnim.kill();
        this.keyframeAnim = null;
      }
      const box = this.$refs.keyframeBox;
      if (box) {
        anime.remove(box);
        box.style.transform = '';
      }
    },
    collectStaggerBoxes() {
      const boxes = [];
      for (let i = 1; i <= 8; i++) {
        const ref = this.$refs['staggerBox' + i];
        if (Array.isArray(ref)) boxes.push(ref[0]);
        else if (ref) boxes.push(ref);
      }
      return boxes;
    },
    playStaggerDemo() {
      this.resetStaggerDemo();
      this.$nextTick(() => {
        const boxes = this.collectStaggerBoxes();
        if (!boxes.length) return;
        this.staggerAnim = anime({
          targets: boxes,
          translateX: 200,
          rotate: '1turn',
          delay: anime.stagger(this.params.stagger),
          duration: this.params.duration,
          easing: this.params.easing,
          loop: this.params.loop,
          direction: this.params.direction
        });
      });
    },
    playStaggerRandomDemo() {
      this.resetStaggerDemo();
      this.$nextTick(() => {
        const boxes = this.collectStaggerBoxes();
        if (!boxes.length) return;
        this.staggerAnim = anime({
          targets: boxes,
          translateX: 200,
          scale: 1.4,
          delay: anime.stagger([50, 300]),
          duration: this.params.duration,
          easing: this.params.easing,
          loop: this.params.loop,
          direction: this.params.direction
        });
      });
    },
    resetStaggerDemo() {
      if (this.staggerAnim) {
        this.staggerAnim.kill();
        this.staggerAnim = null;
      }
      for (let i = 1; i <= 8; i++) {
        const ref = this.$refs['staggerBox' + i];
        const el = Array.isArray(ref) ? ref[0] : ref;
        if (el) {
          anime.remove(el);
          el.style.transform = '';
        }
      }
    },
    playCallbacksDemo() {
      this.resetCallbacksDemo();
      this.$nextTick(() => {
        const box = this.$refs.callbackBox;
        if (!box) return;
        this.callbackAnim = anime({
          targets: box,
          translateX: 250,
          rotate: '1turn',
          duration: 2000,
          delay: this.params.delay,
          easing: this.params.easing,
          loop: this.params.loop,
          direction: this.params.direction,
          begin: () => {
            this.callbacks.begin = true;
          },
          update: (anim) => {
            this.updateProgress = Math.round((anim.progress || 0) * 100);
          },
          complete: () => {
            this.callbacks.complete = true;
          },
          loopChange: () => {
            this.loopCount += 1;
          }
        });
      });
    },
    resetCallbacksDemo() {
      if (this.callbackAnim) {
        this.callbackAnim.kill();
        this.callbackAnim = null;
      }
      this.callbacks = { begin: false, complete: false };
      this.updateProgress = 0;
      this.loopCount = 0;
      const box = this.$refs.callbackBox;
      if (box) {
        anime.remove(box);
        box.style.transform = '';
      }
    },
    playPlaybackDemo() {
      if (this.playbackAnim) this.playbackAnim.kill();
      this.$nextTick(() => {
        const box = this.$refs.playbackBox;
        if (!box) return;
        this.isPlaying = true;
        this.playbackAnim = anime({
          targets: box,
          translateX: 200,
          rotate: '1turn',
          scale: 1.3,
          duration: 2000,
          delay: this.params.delay,
          easing: this.params.easing,
          loop: this.params.loop,
          direction: this.params.direction,
          update: (anim) => {
            this.currentTime = Math.round(anim.currentTime || 0);
          },
          complete: () => {
            this.isPlaying = false;
          }
        });
      });
    },
    pausePlaybackDemo() {
      if (this.playbackAnim) {
        this.playbackAnim.pause();
        this.isPlaying = false;
      }
    },
    restartPlaybackDemo() {
      if (this.playbackAnim) {
        this.playbackAnim.restart();
        this.isPlaying = true;
      }
    },
    seekPlaybackDemo() {
      if (this.playbackAnim) {
        this.playbackAnim.seek(1000);
        this.currentTime = 1000;
      }
    },
    reversePlaybackDemo() {
      if (this.playbackAnim) {
        this.playbackAnim.reverse();
      }
    },
    killPlaybackDemo() {
      if (this.playbackAnim) {
        this.playbackAnim.kill();
        this.playbackAnim = null;
      }
      this.isPlaying = false;
      this.currentTime = 0;
      this.seekTime = 0;
      const box = this.$refs.playbackBox;
      if (box) {
        anime.remove(box);
        box.style.transform = '';
      }
    },
    onSeekChange(val) {
      if (this.playbackAnim) {
        this.playbackAnim.seek(val);
        this.currentTime = val;
      }
    }
  }
};
</script>

<style scoped>
.animejs-animation-container {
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

.value-tag {
  margin: 0 4px 4px 0;
  font-family: 'Monaco', 'Menlo', monospace;
}

.control-content {
  padding: 10px 8px;
}

.control-item {
  margin-bottom: 14px;
}

.control-item > label {
  display: block;
  font-size: 12px;
  color: #606266;
  margin-bottom: 6px;
  font-weight: 500;
}

.control-item .el-select {
  width: 100%;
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

.demo-box {
  background: linear-gradient(135deg, #f5f7fa 0%, #e4e7ed 100%);
  border-radius: 10px;
  padding: 30px 20px;
  margin-bottom: 15px;
  min-height: 180px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}

.basic-area {
  display: flex;
  flex-direction: column;
  gap: 16px;
  width: 100%;
}

.basic-row {
  display: flex;
  align-items: center;
  gap: 20px;
}

.basic-row .label {
  width: 140px;
  font-size: 13px;
  color: #606266;
  font-weight: 500;
}

.basic-box {
  width: 60px;
  height: 60px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 10px;
  will-change: transform;
}

.keyframe-area,
.callback-area,
.playback-area {
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
  min-height: 140px;
}

.keyframe-box {
  width: 80px;
  height: 80px;
  background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
  border-radius: 50%;
  will-change: transform;
}

.stagger-area {
  display: flex;
  gap: 12px;
  justify-content: center;
  align-items: center;
  width: 100%;
}

.stagger-box {
  width: 40px;
  height: 40px;
  background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
  border-radius: 8px;
  will-change: transform;
}

.callback-box {
  width: 100px;
  height: 100px;
  background: linear-gradient(135deg, #43e97b 0%, #38f9d7 100%);
  border-radius: 12px;
  will-change: transform;
}

.playback-box {
  width: 80px;
  height: 80px;
  background: linear-gradient(135deg, #fa709a 0%, #fee140 100%);
  border-radius: 12px;
  will-change: transform;
}

.playback-controls {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 16px;
  justify-content: center;
}

.seek-slider {
  display: flex;
  align-items: center;
  margin-top: 12px;
  width: 100%;
}

.callback-display {
  margin-top: 14px;
  padding: 10px 14px;
  background: #ffffff;
  border-radius: 6px;
  font-size: 12px;
  color: #606266;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 6px;
  width: 100%;
}

.button-group {
  margin-top: 15px;
  text-align: center;
}

.code-snippet {
  background: #f5f7fa;
  border-radius: 6px;
  overflow: hidden;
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
  max-height: 600px;
}

.full-code code {
  background: transparent;
  color: inherit;
  padding: 0;
}
</style>
