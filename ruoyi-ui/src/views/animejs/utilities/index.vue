<template>
  <div class="animejs-utilities-container">
    <el-row :gutter="20">
      <el-col :span="8">
        <el-card class="info-card" shadow="hover">
          <div slot="header" class="card-header">
            <span>Utilities 工具函数</span>
            <el-tag size="mini" type="success">anime.js 3.x</el-tag>
          </div>
          <div class="content">
            <p class="lead">
              基于 anime.js 3.x 的实用工具函数演示。本页展示 <code>stagger</code>、
              <code>utils.random</code>、<code>utils.clamp</code>、
              <code>utils.mapRange</code>、<code>utils.lerp</code>、
              <code>utils.degToRad</code>、<code>utils.radToDeg</code>、
              <code>anime.remove</code>、<code>anime.get</code> 等功能。
            </p>

            <h3>核心函数</h3>
            <el-table :data="funcTable" size="mini" border stripe>
              <el-table-column prop="name" label="函数" width="170">
                <template slot-scope="{ row }">
                  <code>{{ row.name }}</code>
                </template>
              </el-table-column>
              <el-table-column prop="syntax" label="语法" width="170">
                <template slot-scope="{ row }">
                  <code class="syntax">{{ row.syntax }}</code>
                </template>
              </el-table-column>
              <el-table-column prop="desc" label="说明" />
            </el-table>

            <h3>使用场景</h3>
            <el-alert
              title="典型应用"
              type="info"
              :closable="false"
              show-icon
              style="margin-top: 10px;"
            >
              <div style="line-height: 1.8;">
                • 列表项依次入场（stagger 交错延迟）<br>
                • 粒子效果随机生成（utils.random）<br>
                • 数值范围限制与循环（utils.clamp）<br>
                • 数值插值与映射（lerp / mapRange）<br>
                • 角度与弧度互转（degToRad / radToDeg）<br>
                • 动态读取与移除动画（get / remove）
              </div>
            </el-alert>
          </div>
        </el-card>

        <el-card class="control-card" shadow="hover">
          <div slot="header" class="card-header">
            <span>参数控制</span>
          </div>
          <div class="control-content">
            <div class="control-item">
              <div class="control-label">
                <span>stagger 延迟</span>
                <el-tag size="mini" type="info">{{ params.staggerDelay }}ms</el-tag>
              </div>
              <el-slider
                v-model="params.staggerDelay"
                :min="0"
                :max="300"
                :step="10"
                show-input
              />
            </div>

            <div class="control-item">
              <div class="control-label">
                <span>stagger from</span>
                <el-tag size="mini" type="warning">{{ params.staggerFrom }}</el-tag>
              </div>
              <el-radio-group v-model="params.staggerFrom" size="small">
                <el-radio-button label="first">first</el-radio-button>
                <el-radio-button label="center">center</el-radio-button>
                <el-radio-button label="last">last</el-radio-button>
                <el-radio-button label="random">random</el-radio-button>
              </el-radio-group>
            </div>

            <div class="control-item">
              <div class="control-label">
                <span>random 范围</span>
                <el-tag size="mini" type="success">{{ params.randomMin }} - {{ params.randomMax }}</el-tag>
              </div>
              <div style="display: flex; gap: 10px; margin-top: 8px;">
                <el-input-number
                  v-model="params.randomMin"
                  :min="0"
                  :max="50"
                  size="small"
                  style="flex: 1;"
                />
                <el-input-number
                  v-model="params.randomMax"
                  :min="50"
                  :max="200"
                  size="small"
                  style="flex: 1;"
                />
              </div>
            </div>

            <div class="control-item">
              <div class="control-label">
                <span>clamp 范围</span>
                <el-tag size="mini" type="danger">{{ params.clampMin }} - {{ params.clampMax }}</el-tag>
              </div>
              <div style="display: flex; gap: 10px; margin-top: 8px;">
                <el-input-number
                  v-model="params.clampMin"
                  :min="-100"
                  :max="0"
                  size="small"
                  style="flex: 1;"
                />
                <el-input-number
                  v-model="params.clampMax"
                  :min="0"
                  :max="200"
                  size="small"
                  style="flex: 1;"
                />
              </div>
            </div>
          </div>
        </el-card>
      </el-col>

      <el-col :span="16">
        <!-- stagger() 演示 -->
        <el-card class="demo-card" shadow="hover">
          <div slot="header" class="card-header">
            <span>stagger() 交错动画</span>
            <div>
              <el-button size="mini" type="primary" @click="playStagger">播放</el-button>
              <el-button size="mini" @click="playStaggerValues">值交错</el-button>
              <el-button size="mini" @click="resetStagger">重置</el-button>
            </div>
          </div>
          <div class="demo-section">
            <div class="demo-description">
              <p>
                <code>stagger(value, options?)</code> 创建交错延迟函数，
                让多个元素依次执行动画。支持时间交错和值交错两种模式。
              </p>
            </div>
            <div class="stagger-demo">
              <div
                v-for="i in 8"
                :key="'stagger-' + i"
                class="stagger-item"
              >
                {{ i }}
              </div>
            </div>
            <div class="code-snippet">
              <pre><code>import anime, { stagger } from '@/utils/anime';

anime({
  targets: '.stagger-item',
  translateX: 250,
  opacity: 1,
  delay: stagger({{ params.staggerDelay }}, {
    from: '{{ params.staggerFrom }}'
  }),
  duration: 800,
  easing: 'easeOutExpo'
});

// 值交错
anime({
  targets: '.stagger-item',
  scale: stagger([0.5, 1.5], { from: 'center' })
});</code></pre>
            </div>
          </div>
        </el-card>

        <el-row :gutter="15" style="margin-top: 20px;">
          <!-- utils.random 演示 -->
          <el-col :span="12">
            <el-card class="demo-card" shadow="hover">
              <div slot="header" class="card-header">
                <span>utils.random(min, max)</span>
                <el-button size="mini" type="primary" @click="regenRandom">生成</el-button>
              </div>
              <div class="demo-section">
                <div class="demo-description">
                  <p>
                    <code>utils.random(min, max)</code> 在指定范围内生成随机数，
                    常用于粒子效果、随机属性值等场景。
                  </p>
                </div>
                <div class="random-demo">
                  <div class="particle-container">
                    <div
                      v-for="(p, idx) in randomParticles"
                      :key="'rand-' + idx"
                      class="particle"
                      :style="{
                        left: p.x + '%',
                        top: p.y + '%',
                        width: p.size + 'px',
                        height: p.size + 'px',
                        background: p.color,
                        opacity: p.opacity
                      }"
                    ></div>
                  </div>
                  <div class="random-results">
                    <span
                      v-for="(p, idx) in randomParticles.slice(0, 8)"
                      :key="'rand-val-' + idx"
                      class="random-chip"
                    >{{ p.size }}</span>
                  </div>
                </div>
                <div class="code-snippet">
                  <pre><code>import { utils } from '@/utils/anime';

utils.random({{ params.randomMin }}, {{ params.randomMax }});
// 生成 25 个粒子
const particles = [];
for (let i = 0; i < 25; i++) {
  particles.push({
    x: utils.random(0, 100),
    y: utils.random(0, 100),
    size: utils.random({{ params.randomMin }}, {{ params.randomMax }}),
    opacity: utils.random(0.3, 1)
  });
}</code></pre>
                </div>
              </div>
            </el-card>
          </el-col>

          <!-- utils.clamp 演示 -->
          <el-col :span="12">
            <el-card class="demo-card" shadow="hover">
              <div slot="header" class="card-header">
                <span>utils.clamp(val, min, max)</span>
              </div>
              <div class="demo-section">
                <div class="demo-description">
                  <p>
                    <code>utils.clamp(val, min, max)</code> 将值限制在指定范围内。
                    小于 min 返回 min，大于 max 返回 max。
                  </p>
                </div>
                <div class="clamp-demo">
                  <div class="clamp-controls">
                    <span>v =</span>
                    <el-slider
                      v-model="clampInput"
                      :min="-100"
                      :max="200"
                      :step="1"
                      show-input
                      style="flex: 1; margin: 0 15px;"
                    />
                  </div>
                  <div class="clamp-result">
                    <div class="result-item">
                      <span class="result-label">原始值</span>
                      <span class="result-value">{{ clampInput }}</span>
                    </div>
                    <div class="result-arrow">→</div>
                    <div class="result-item highlight">
                      <span class="result-label">clamp 后</span>
                      <span class="result-value">{{ clampResult }}</span>
                    </div>
                  </div>
                  <div class="clamp-bar-wrapper">
                    <div
                      class="clamp-bar"
                      :style="{
                        left: params.clampMin + '%',
                        width: (params.clampMax - params.clampMin) + '%'
                      }"
                    ></div>
                    <div
                      class="clamp-indicator"
                      :style="{ left: clampIndicatorPos + '%' }"
                    ></div>
                  </div>
                </div>
                <div class="code-snippet">
                  <pre><code>import { utils } from '@/utils/anime';

utils.clamp({{ clampInput }}, {{ params.clampMin }}, {{ params.clampMax }});
// → {{ clampResult }}</code></pre>
                </div>
              </div>
            </el-card>
          </el-col>
        </el-row>

        <el-row :gutter="15" style="margin-top: 20px;">
          <!-- utils.mapRange 演示 -->
          <el-col :span="12">
            <el-card class="demo-card" shadow="hover">
              <div slot="header" class="card-header">
                <span>utils.mapRange()</span>
              </div>
              <div class="demo-section">
                <div class="demo-description">
                  <p>
                    <code>utils.mapRange(val, inMin, inMax, outMin, outMax)</code>
                    将值从输入范围线性映射到输出范围。
                  </p>
                </div>
                <div class="maprange-demo">
                  <div class="maprange-row">
                    <span class="mr-label">输入值</span>
                    <el-slider
                      v-model="mapInput"
                      :min="0"
                      :max="100"
                      :step="1"
                      show-input
                      style="flex: 1; margin: 0 15px;"
                    />
                  </div>
                  <div class="maprange-visual">
                    <div class="mr-scale">
                      <span>0</span>
                      <div class="mr-track">
                        <div
                          class="mr-fill"
                          :style="{ width: mapInput + '%' }"
                        ></div>
                        <div
                          class="mr-pointer"
                          :style="{ left: mapInput + '%' }"
                        ></div>
                      </div>
                      <span>100</span>
                    </div>
                    <div class="mr-arrow">↓ 映射到 0 - 360</div>
                    <div class="mr-scale output">
                      <span>0°</span>
                      <div class="mr-track">
                        <div
                          class="mr-fill output"
                          :style="{ width: (mapResult / 360 * 100) + '%' }"
                        ></div>
                        <div
                          class="mr-pointer output"
                          :style="{ left: (mapResult / 360 * 100) + '%' }"
                        ></div>
                      </div>
                      <span>360°</span>
                    </div>
                    <div class="mr-result">结果: <b>{{ mapResult.toFixed(2) }}°</b></div>
                  </div>
                </div>
                <div class="code-snippet">
                  <pre><code>import { utils } from '@/utils/anime';

utils.mapRange({{ mapInput }}, 0, 100, 0, 360);
// → {{ mapResult.toFixed(2) }}</code></pre>
                </div>
              </div>
            </el-card>
          </el-col>

          <!-- utils.lerp 演示 -->
          <el-col :span="12">
            <el-card class="demo-card" shadow="hover">
              <div slot="header" class="card-header">
                <span>utils.lerp()</span>
              </div>
              <div class="demo-section">
                <div class="demo-description">
                  <p>
                    <code>utils.lerp(start, end, t)</code> 基于进度 t (0~1)
                    在 start 和 end 之间进行线性插值。
                  </p>
                </div>
                <div class="lerp-demo">
                  <div class="lerp-row">
                    <span class="lerp-label">进度 t =</span>
                    <el-slider
                      v-model="lerpT"
                      :min="0"
                      :max="1"
                      :step="0.01"
                      show-input
                      style="flex: 1; margin: 0 15px;"
                    />
                  </div>
                  <div class="lerp-visual">
                    <div class="lerp-track">
                      <div class="lerp-start">0</div>
                      <div class="lerp-end">100</div>
                      <div
                        class="lerp-marker"
                        :style="{ left: (lerpT * 100) + '%' }"
                      >
                        <div class="lerp-ball"></div>
                        <div class="lerp-val">{{ lerpResult.toFixed(2) }}</div>
                      </div>
                    </div>
                  </div>
                </div>
                <div class="code-snippet">
                  <pre><code>import { utils } from '@/utils/anime';

utils.lerp(0, 100, {{ parseFloat(lerpT).toFixed(2) }});
// → {{ lerpResult.toFixed(2) }}</code></pre>
                </div>
              </div>
            </el-card>
          </el-col>
        </el-row>

        <el-row :gutter="15" style="margin-top: 20px;">
          <!-- degToRad / radToDeg 演示 -->
          <el-col :span="12">
            <el-card class="demo-card" shadow="hover">
              <div slot="header" class="card-header">
                <span>utils.degToRad() / radToDeg()</span>
              </div>
              <div class="demo-section">
                <div class="demo-description">
                  <p>
                    <code>utils.degToRad(deg)</code> 角度转弧度，
                    <code>utils.radToDeg(rad)</code> 弧度转角度。
                  </p>
                </div>
                <div class="rad-demo">
                  <div class="rad-converter">
                    <div class="rad-input">
                      <span>角度</span>
                      <el-slider
                        v-model="degInput"
                        :min="0"
                        :max="360"
                        :step="15"
                        show-input
                        style="flex: 1; margin: 0 15px;"
                      />
                      <span class="rad-arrow">→</span>
                      <span class="rad-output">{{ degToRadResult }} rad</span>
                    </div>
                    <div class="rad-input">
                      <span>弧度</span>
                      <el-slider
                        v-model="radInput"
                        :min="0"
                        :max="6.2832"
                        :step="0.1"
                        show-input
                        style="flex: 1; margin: 0 15px;"
                      />
                      <span class="rad-arrow">→</span>
                      <span class="rad-output">{{ radToDegResult }}°</span>
                    </div>
                  </div>
                  <div class="rad-visual">
                    <div
                      class="rad-circle"
                      :style="{ transform: 'rotate(' + degInput + 'deg)' }"
                    >
                      <div class="rad-pointer"></div>
                    </div>
                  </div>
                </div>
                <div class="code-snippet">
                  <pre><code>import { utils } from '@/utils/anime';

utils.degToRad({{ degInput }});  // → {{ degToRadResult }} rad
utils.radToDeg({{ radInput }});  // → {{ radToDegResult }}°</code></pre>
                </div>
              </div>
            </el-card>
          </el-col>

          <!-- anime.remove / anime.get 演示 -->
          <el-col :span="12">
            <el-card class="demo-card" shadow="hover">
              <div slot="header" class="card-header">
                <span>anime.remove() / anime.get()</span>
              </div>
              <div class="demo-section">
                <div class="demo-description">
                  <p>
                    <code>anime.remove(targets)</code> 移除目标上的所有动画，
                    <code>anime.get(targets)</code> 选择 DOM 元素。
                  </p>
                </div>
                <div class="remove-demo">
                  <div class="remove-row">
                    <div
                      v-for="i in 4"
                      :key="'remove-box-' + i"
                      class="remove-box"
                    >
                      {{ i }}
                    </div>
                  </div>
                  <div class="remove-controls">
                    <el-button size="small" type="primary" @click="playRemoveDemo">
                      播放循环动画
                    </el-button>
                    <el-button size="small" type="danger" @click="doRemove">
                      anime.remove()
                    </el-button>
                    <el-button size="small" type="success" @click="doGet">
                      anime.get()
                    </el-button>
                    <el-button size="small" @click="resetRemoveDemo">重置</el-button>
                  </div>
                  <div class="remove-info">
                    <el-tag size="small" :type="removeStatus === 'idle' ? 'info' : removeStatus === 'playing' ? 'success' : 'warning'">
                      {{ removeStatusText }}
                    </el-tag>
                    <span v-if="getResult" class="get-result">{{ getResult }}</span>
                  </div>
                </div>
                <div class="code-snippet">
                  <pre><code>import anime from '@/utils/anime';

// 播放循环动画
const anim = anime({
  targets: '.remove-box',
  translateX: [
    { value: 200, duration: 1000 },
    { value: 0, duration: 1000 }
  ],
  loop: true
});

// anime.get() 获取元素
const els = anime.get('.remove-box');
console.log(els); // NodeList

// anime.remove() 移除动画
anime.remove('.remove-box');</code></pre>
                </div>
              </div>
            </el-card>
          </el-col>
        </el-row>

        <!-- 组合使用 -->
        <el-card class="demo-card" shadow="hover" style="margin-top: 20px;">
          <div slot="header" class="card-header">
            <span>组合使用 · 粒子系统</span>
            <el-button size="mini" type="primary" @click="playCombined">重新生成</el-button>
          </div>
          <div class="demo-section">
            <div class="demo-description">
              <p>
                综合使用 <code>stagger</code>、<code>utils.random</code>、
                <code>utils.mapRange</code>、<code>utils.lerp</code> 等函数创建的交互式粒子演示。
              </p>
            </div>
            <div class="combined-demo">
              <div class="combined-container">
                <div
                  v-for="i in 20"
                  :key="'combo-' + i"
                  class="combo-dot"
                ></div>
              </div>
              <div class="combined-controls">
                <span>数量: 20</span>
                <span>延迟: stagger(50)</span>
                <span>持续: 1500ms</span>
              </div>
            </div>
            <div class="code-snippet">
              <pre><code>import anime, { stagger, utils } from '@/utils/anime';

anime({
  targets: '.combo-dot',
  translateX: () => utils.random(-150, 150),
  translateY: () => utils.random(-100, 100),
  rotate: () => utils.random(0, 360),
  scale: () => utils.mapRange(
    utils.random(0, 100), 0, 100, 0.5, 2
  ),
  backgroundColor: () => {
    const hue = utils.mapRange(utils.random(0, 100), 0, 100, 200, 360);
    return `hsl(${hue}, 70%, 60%)`;
  },
  delay: stagger(50),
  duration: 1500,
  easing: 'easeOutElastic',
  loop: true,
  direction: 'alternate'
});</code></pre>
            </div>
          </div>
        </el-card>

        <!-- 完整代码示例 -->
        <el-card class="code-card" shadow="hover" style="margin-top: 20px;">
          <div slot="header" class="card-header">
            <span>完整导入与示例</span>
          </div>
          <pre class="full-code"><code>import anime, { stagger, utils } from '@/utils/anime';

// ===== stagger() =====
anime({
  targets: '.item',
  translateX: 250,
  delay: stagger(100, { from: 'center' }),
  duration: 800
});

// ===== utils.random() =====
const x = utils.random(0, 100);
const particles = [];
for (let i = 0; i < 20; i++) {
  particles.push({
    x: utils.random(0, 100),
    y: utils.random(0, 100),
    size: utils.random(10, 50)
  });
}

// ===== utils.clamp() =====
utils.clamp(150, 0, 100);  // → 100
utils.clamp(-20, 0, 100);  // → 0
utils.clamp(50, 0, 100);   // → 50

// ===== utils.mapRange() =====
utils.mapRange(50, 0, 100, 0, 360);  // → 180

// ===== utils.lerp() =====
utils.lerp(0, 100, 0.5);  // → 50
utils.lerp(10, 20, 0.25); // → 12.5

// ===== utils.degToRad() / radToDeg() =====
utils.degToRad(180);   // → Math.PI
utils.radToDeg(Math.PI); // → 180

// ===== anime.remove() =====
const anim = anime({ targets: '.box', translateX: 250, loop: true });
anime.remove('.box');  // 移除 .box 上的所有动画

// ===== anime.get() =====
const elements = anime.get('.box');  // 返回 NodeList

// ===== 组合使用 =====
anime({
  targets: '.particle',
  translateX: () => utils.random(-200, 200),
  scale: () => utils.mapRange(utils.random(0, 100), 0, 100, 0.5, 2),
  rotate: () => utils.lerp(0, 360, utils.random(0, 100) / 100),
  delay: stagger(50),
  duration: 2000,
  loop: true,
  direction: 'alternate'
});</code></pre>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<script>
import anime, { stagger, utils } from '@/utils/anime';

export default {
  name: 'AnimeJsUtilities',
  data() {
    return {
      funcTable: [
        { name: 'stagger()', syntax: 'stagger(val, opts?)', desc: '创建交错延迟函数' },
        { name: 'utils.random()', syntax: 'random(min, max)', desc: '生成范围内随机数' },
        { name: 'utils.clamp()', syntax: 'clamp(val, min, max)', desc: '将值限制在范围内' },
        { name: 'utils.mapRange()', syntax: 'mapRange(v,iLo,iHi,oLo,oHi)', desc: '范围线性映射' },
        { name: 'utils.lerp()', syntax: 'lerp(start, end, t)', desc: '基于进度的线性插值' },
        { name: 'utils.degToRad()', syntax: 'degToRad(deg)', desc: '角度转弧度' },
        { name: 'utils.radToDeg()', syntax: 'radToDeg(rad)', desc: '弧度转角度' },
        { name: 'anime.remove()', syntax: 'remove(targets)', desc: '移除动画' },
        { name: 'anime.get()', syntax: 'get(targets)', desc: '获取 DOM 元素' }
      ],
      params: {
        staggerDelay: 100,
        staggerFrom: 'first',
        randomMin: 10,
        randomMax: 60,
        clampMin: 0,
        clampMax: 100
      },
      clampInput: 150,
      mapInput: 50,
      lerpT: 0.5,
      degInput: 180,
      radInput: 3.14159,
      randomParticles: [],
      removeStatus: 'idle',
      getResult: '',
      combinedInstance: null
    };
  },
  computed: {
    clampResult() {
      return utils.clamp(this.clampInput, this.params.clampMin, this.params.clampMax);
    },
    clampIndicatorPos() {
      const range = this.params.clampMax - this.params.clampMin;
      let pos = this.clampInput;
      if (pos < this.params.clampMin) pos = this.params.clampMin;
      if (pos > this.params.clampMax) pos = this.params.clampMax;
      return ((pos - this.params.clampMin) / range) * 100;
    },
    mapResult() {
      return utils.mapRange(this.mapInput, 0, 100, 0, 360);
    },
    lerpResult() {
      return utils.lerp(0, 100, parseFloat(this.lerpT));
    },
    degToRadResult() {
      return parseFloat(utils.degToRad(this.degInput).toFixed(4));
    },
    radToDegResult() {
      return parseFloat(utils.radToDeg(this.radInput).toFixed(2));
    },
    removeStatusText() {
      return {
        idle: '等待播放',
        playing: '动画播放中',
        removed: '动画已移除'
      }[this.removeStatus];
    }
  },
  watch: {
    'params.randomMax': {
      deep: true,
      handler() {
        this.regenRandom();
      }
    }
  },
  mounted() {
    this.regenRandom();
    this.$nextTick(() => {
      this.playStagger();
      this.playCombined();
    });
  },
  beforeDestroy() {
    if (this.combinedInstance) {
      this.combinedInstance.pause && this.combinedInstance.pause();
      this.combinedInstance = null;
    }
  },
  methods: {
    playStagger() {
      anime({
        targets: '.stagger-item',
        translateX: 0,
        opacity: 0.7,
        scale: 1,
        duration: 100
      });
      this.$nextTick(() => {
        anime({
          targets: '.stagger-item',
          translateX: 250,
          opacity: 1,
          delay: stagger(this.params.staggerDelay, {
            from: this.params.staggerFrom
          }),
          duration: 800,
          easing: 'easeOutExpo'
        });
      });
    },
    playStaggerValues() {
      anime({
        targets: '.stagger-item',
        translateX: 0,
        opacity: 0.7,
        scale: 1,
        duration: 100
      });
      this.$nextTick(() => {
        anime({
          targets: '.stagger-item',
          scale: stagger([0.3, 1.8], { from: 'center' }),
          translateX: 250,
          duration: 1200,
          easing: 'easeOutElastic'
        });
      });
    },
    resetStagger() {
      anime({
        targets: '.stagger-item',
        translateX: 0,
        opacity: 0.7,
        scale: 1,
        duration: 400,
        easing: 'easeOutQuad'
      });
    },
    regenRandom() {
      const colors = ['#409EFF', '#67C23A', '#E6A23C', '#F56C6C', '#909399', '#00D8FF', '#FF6B6B'];
      const count = 25;
      const newParticles = [];
      for (let i = 0; i < count; i++) {
        newParticles.push({
          x: utils.random(0, 100),
          y: utils.random(0, 100),
          size: Math.round(utils.random(this.params.randomMin, this.params.randomMax)),
          color: colors[Math.floor(Math.random() * colors.length)],
          opacity: utils.random(0.3, 1)
        });
      }
      this.randomParticles = newParticles;
    },
    playRemoveDemo() {
      this.removeStatus = 'playing';
      anime({
        targets: '.remove-box',
        translateX: [
          { value: 180, duration: 1000 },
          { value: 0, duration: 1000 }
        ],
        rotate: [
          { value: 360, duration: 2000 }
        ],
        delay: stagger(100),
        loop: true,
        easing: 'easeInOutSine'
      });
    },
    doRemove() {
      anime.remove('.remove-box');
      this.removeStatus = 'removed';
    },
    doGet() {
      const els = anime.get('.remove-box');
      this.getResult = `获取到 ${els.length} 个元素`;
      this.$message({
        message: `anime.get() 获取到 ${els.length} 个元素`,
        type: 'success',
        duration: 2500
      });
    },
    resetRemoveDemo() {
      anime.remove('.remove-box');
      anime({
        targets: '.remove-box',
        translateX: 0,
        rotate: 0,
        duration: 400,
        easing: 'easeOutQuad'
      });
      this.removeStatus = 'idle';
      this.getResult = '';
    },
    playCombined() {
      if (this.combinedInstance) {
        this.combinedInstance.pause && this.combinedInstance.pause();
      }
      anime({
        targets: '.combo-dot',
        translateX: 0,
        translateY: 0,
        rotate: 0,
        scale: 1,
        backgroundColor: '#409EFF',
        duration: 50
      });
      this.$nextTick(() => {
        this.combinedInstance = anime({
          targets: '.combo-dot',
          translateX: () => utils.random(-150, 150),
          translateY: () => utils.random(-80, 80),
          rotate: () => utils.random(0, 360),
          scale: () => utils.mapRange(utils.random(0, 100), 0, 100, 0.5, 2),
          backgroundColor: () => {
            const hue = utils.mapRange(utils.random(0, 100), 0, 100, 200, 360);
            return 'hsl(' + hue + ', 70%, 60%)';
          },
          borderRadius: () => (utils.random(0, 100) > 50 ? '50%' : '8px'),
          delay: stagger(50),
          duration: 1500,
          easing: 'easeOutElastic',
          loop: true,
          direction: 'alternate'
        });
      });
    }
  }
};
</script>

<style scoped>
.animejs-utilities-container {
  padding: 20px;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.info-card .content h3 {
  margin: 16px 0 8px;
  font-size: 14px;
  color: #303133;
}

.info-card .content p.lead {
  line-height: 1.8;
  color: #606266;
  font-size: 13px;
}

.info-card .content p.lead code {
  background: #f0f2f5;
  padding: 1px 5px;
  border-radius: 3px;
  color: #e6a23c;
  font-size: 12px;
}

.param-table .syntax {
  font-size: 11px;
  color: #909399;
}

.control-content {
  padding: 10px 0;
}

.control-item {
  margin-bottom: 20px;
  padding-bottom: 15px;
  border-bottom: 1px solid #EBEEF5;
}

.control-item:last-child {
  border-bottom: none;
  margin-bottom: 10px;
}

.control-label {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 10px;
  font-size: 13px;
  font-weight: 500;
  color: #303133;
}

.demo-card .demo-section {
  padding: 15px 5px;
}

.demo-description {
  margin-bottom: 15px;
}

.demo-description p {
  line-height: 1.7;
  color: #606266;
  font-size: 13px;
  margin: 0;
}

.demo-description code {
  background: #f0f2f5;
  padding: 1px 5px;
  border-radius: 3px;
  color: #409EFF;
  font-size: 12px;
}

/* Stagger 演示 */
.stagger-demo {
  display: flex;
  gap: 10px;
  justify-content: flex-start;
  padding: 25px 10px;
  background: #f5f7fa;
  border-radius: 8px;
  overflow: hidden;
}

.stagger-item {
  width: 50px;
  height: 50px;
  flex-shrink: 0;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-weight: bold;
  font-size: 14px;
  opacity: 0.7;
  transform: translateX(0);
  will-change: transform, opacity;
  box-shadow: 0 2px 8px rgba(102, 126, 234, 0.3);
}

/* Random 演示 */
.random-demo {
  padding: 10px 0;
}

.particle-container {
  position: relative;
  width: 100%;
  height: 200px;
  background: linear-gradient(135deg, #f5f7fa 0%, #e4e7ed 100%);
  border-radius: 8px;
  overflow: hidden;
}

.particle {
  position: absolute;
  border-radius: 50%;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.15);
  transition: all 0.3s ease;
}

.random-results {
  display: flex;
  gap: 4px;
  margin-top: 12px;
  flex-wrap: wrap;
}

.random-chip {
  background: #ecf5ff;
  color: #409eff;
  padding: 2px 8px;
  border-radius: 3px;
  font-size: 11px;
  font-family: 'Monaco', 'Menlo', monospace;
}

/* Clamp 演示 */
.clamp-demo {
  padding: 10px 0;
}

.clamp-controls {
  display: flex;
  align-items: center;
  gap: 10px;
}

.clamp-controls span {
  font-weight: 500;
  font-size: 13px;
  color: #606266;
}

.clamp-result {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 15px;
  margin: 15px 0;
}

.result-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 10px 20px;
  background: #f5f7fa;
  border-radius: 8px;
  min-width: 80px;
}

.result-item.highlight {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
}

.result-label {
  font-size: 12px;
  opacity: 0.7;
  margin-bottom: 4px;
}

.result-item.highlight .result-label {
  color: white;
  opacity: 0.8;
}

.result-value {
  font-size: 20px;
  font-weight: bold;
}

.result-item.highlight .result-value {
  color: white;
}

.result-arrow {
  font-size: 24px;
  color: #c0c4cc;
}

.clamp-bar-wrapper {
  position: relative;
  height: 12px;
  background: #ebeef5;
  border-radius: 6px;
  margin: 15px 0 5px;
}

.clamp-bar {
  position: absolute;
  height: 100%;
  background: linear-gradient(90deg, #67c23a, #409eff);
  border-radius: 6px;
  opacity: 0.5;
}

.clamp-indicator {
  position: absolute;
  top: -4px;
  width: 4px;
  height: 20px;
  background: #f56c6c;
  border-radius: 2px;
  transform: translateX(-50%);
  box-shadow: 0 0 4px rgba(245, 108, 108, 0.6);
}

/* MapRange 演示 */
.maprange-demo {
  padding: 10px 0;
}

.maprange-row {
  display: flex;
  align-items: center;
  gap: 10px;
}

.mr-label {
  font-weight: 500;
  font-size: 13px;
  color: #606266;
}

.maprange-visual {
  margin-top: 15px;
}

.mr-scale {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 5px;
}

.mr-scale span {
  font-size: 11px;
  color: #909399;
  font-family: 'Monaco', 'Menlo', monospace;
  min-width: 25px;
  text-align: center;
}

.mr-track {
  flex: 1;
  position: relative;
  height: 14px;
  background: #ebeef5;
  border-radius: 7px;
  overflow: visible;
}

.mr-fill {
  position: absolute;
  top: 0;
  left: 0;
  height: 100%;
  background: linear-gradient(90deg, #67c23a, #409eff);
  border-radius: 7px;
  transition: width 0.2s ease;
}

.mr-fill.output {
  background: linear-gradient(90deg, #e6a23c, #f56c6c);
}

.mr-pointer {
  position: absolute;
  top: -3px;
  width: 4px;
  height: 20px;
  background: #409eff;
  border-radius: 2px;
  transform: translateX(-50%);
  box-shadow: 0 0 4px rgba(64, 158, 255, 0.6);
  transition: left 0.2s ease;
}

.mr-pointer.output {
  background: #f56c6c;
  box-shadow: 0 0 4px rgba(245, 108, 108, 0.6);
}

.mr-arrow {
  text-align: center;
  font-size: 18px;
  color: #c0c4cc;
  margin: 5px 0;
}

.mr-result {
  text-align: center;
  margin-top: 10px;
  font-size: 14px;
  color: #606266;
}

.mr-result b {
  color: #409eff;
  font-size: 16px;
}

/* Lerp 演示 */
.lerp-demo {
  padding: 10px 0;
}

.lerp-row {
  display: flex;
  align-items: center;
  gap: 10px;
}

.lerp-label {
  font-weight: 500;
  font-size: 13px;
  color: #606266;
}

.lerp-visual {
  margin-top: 20px;
  padding: 20px 0;
}

.lerp-track {
  position: relative;
  height: 40px;
  background: linear-gradient(90deg, #409eff, #67c23a);
  border-radius: 20px;
}

.lerp-start,
.lerp-end {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  font-size: 12px;
  color: white;
  font-weight: bold;
  font-family: 'Monaco', 'Menlo', monospace;
  padding: 0 10px;
}

.lerp-start {
  left: 0;
}

.lerp-end {
  right: 0;
}

.lerp-marker {
  position: absolute;
  top: 50%;
  transform: translate(-50%, -50%);
  transition: left 0.2s ease;
}

.lerp-ball {
  width: 24px;
  height: 24px;
  background: white;
  border-radius: 50%;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
  margin: 0 auto;
}

.lerp-val {
  text-align: center;
  margin-top: 4px;
  font-size: 11px;
  font-weight: bold;
  color: #303133;
  font-family: 'Monaco', 'Menlo', monospace;
}

/* Rad 演示 */
.rad-demo {
  padding: 10px 0;
}

.rad-converter {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-bottom: 15px;
}

.rad-input {
  display: flex;
  align-items: center;
  gap: 8px;
}

.rad-input > span:first-child {
  font-size: 13px;
  color: #606266;
  font-weight: 500;
  min-width: 45px;
}

.rad-arrow {
  font-size: 18px;
  color: #c0c4cc;
}

.rad-output {
  font-size: 14px;
  font-weight: bold;
  color: #409eff;
  min-width: 100px;
  font-family: 'Monaco', 'Menlo', monospace;
}

.rad-visual {
  display: flex;
  justify-content: center;
  padding: 20px 0;
}

.rad-circle {
  position: relative;
  width: 100px;
  height: 100px;
  border-radius: 50%;
  border: 3px solid #409eff;
  background: radial-gradient(circle, #ecf5ff 0%, #fff 100%);
  transition: transform 0.3s ease;
}

.rad-pointer {
  position: absolute;
  top: 50%;
  left: 50%;
  width: 45px;
  height: 3px;
  background: linear-gradient(90deg, #409eff, #f56c6c);
  transform-origin: left center;
  transform: translateY(-50%);
  border-radius: 2px;
}

/* Remove/Get 演示 */
.remove-demo {
  padding: 10px 0;
}

.remove-row {
  display: flex;
  gap: 10px;
  justify-content: center;
  padding: 20px;
  background: #f5f7fa;
  border-radius: 8px;
  overflow: hidden;
}

.remove-box {
  width: 50px;
  height: 50px;
  background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-weight: bold;
  font-size: 14px;
  will-change: transform;
  box-shadow: 0 2px 8px rgba(245, 87, 108, 0.3);
}

.remove-controls {
  display: flex;
  gap: 8px;
  justify-content: center;
  margin-top: 12px;
  flex-wrap: wrap;
}

.remove-info {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  margin-top: 12px;
}

.get-result {
  font-size: 12px;
  color: #606266;
  background: #f0f2f5;
  padding: 2px 8px;
  border-radius: 3px;
  font-family: 'Monaco', 'Menlo', monospace;
}

/* Combined 演示 */
.combined-demo {
  padding: 10px 0;
}

.combined-container {
  position: relative;
  height: 220px;
  background: linear-gradient(135deg, #f5f7fa 0%, #e4e7ed 100%);
  border-radius: 8px;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
}

.combo-dot {
  position: absolute;
  width: 20px;
  height: 20px;
  background: #409eff;
  border-radius: 50%;
  will-change: transform, background-color, border-radius;
  top: 50%;
  left: 50%;
  margin: -10px 0 0 -10px;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.15);
}

.combined-controls {
  display: flex;
  gap: 15px;
  justify-content: center;
  margin-top: 12px;
  font-size: 12px;
  color: #909399;
}

/* 代码示例 */
.code-snippet {
  margin-top: 15px;
  background: #282c34;
  border-radius: 6px;
  padding: 12px;
}

.code-snippet pre {
  margin: 0;
}

.code-snippet code {
  color: #abb2bf;
  font-size: 12px;
  line-height: 1.6;
  font-family: 'Monaco', 'Menlo', monospace;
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
  max-height: 500px;
}

.full-code code {
  background: transparent;
  color: inherit;
  padding: 0;
}
</style>
