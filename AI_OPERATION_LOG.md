# AI 操作日志

## 概述
本文件记录AI在开发过程中对项目进行的所有改动和操作，便于追溯和审核。

---

## 操作记录

### 2026-07-21

#### 操作1：修复网关路由配置

**文件**: [RoutesConfig.java](file:///Users/zhouyuxi/RouYi/ruoyi-gateway/src/main/java/com/ruoyi/gateway/config/RoutesConfig.java)

**问题**: 验证码接口 `/code` 与代码生成服务路由 `/code/**` 冲突，导致验证码接口无法正常返回数据。

**修改内容**:
- 将代码生成服务路由从 `/code/**` 改为 `/gen/**`
- 确保网关的验证码接口 `/code` 可以正常访问

**修改前**:
```java
.route("ruoyi-gen", r -> r.path("/code/**")
    .filters(f -> f.stripPrefix(1))
    .uri("http://localhost:9202"))
```

**修改后**:
```java
.route("ruoyi-gen", r -> r.path("/gen/**")
    .filters(f -> f.stripPrefix(1))
    .uri("http://localhost:9202"))
```

---

#### 操作2：禁用验证码校验

**文件**: [application.yml](file:///Users/zhouyuxi/RouYi/ruoyi-gateway/src/main/resources/application.yml)

**问题**: 前端登录时需要验证码，但后端验证码配置未正确禁用。

**修改内容**:
- 设置 `security.captcha.enabled: false`

**修改后**:
```yaml
security:
  captcha:
    enabled: false
    type: math
```

---

#### 操作3：修改前端登录表单验证规则

**文件**: [login.vue](file:///Users/zhouyuxi/RouYi/ruoyi-ui/src/views/login.vue)

**问题**: 前端登录表单验证码字段仍为必填项，导致表单验证失败。

**修改内容**:
- 将 `code` 字段的验证规则从必填改为空数组
- 修改登录数据传递方式，确保发送明文密码

**修改前**:
```javascript
code: [{ required: true, trigger: "change", message: "请输入验证码" }]
```

**修改后**:
```javascript
code: []
```

---

#### 操作4：修复登录数据传递

**文件**: [login.vue](file:///Users/zhouyuxi/RouYi/ruoyi-ui/src/views/login.vue)

**问题**: 前端登录时密码可能被加密后发送，导致后端密码校验失败。

**修改内容**:
- 使用对象展开方式创建登录数据副本，避免直接修改响应式对象
- 确保发送原始密码值

**修改后**:
```javascript
let loginData = { 
  username: this.loginForm.username, 
  password: this.loginForm.password,
  code: this.loginForm.code,
  uuid: this.loginForm.uuid
}
this.$store.dispatch("Login", loginData)
```

---

#### 操作5：创建AI规范文件夹及规范文件

**文件**: 
- .ai-guidelines/README.md
- .ai-guidelines/backend-rules.md
- .ai-guidelines/frontend-rules.md
- .ai-guidelines/safety-rules.md
- .ai-guidelines/operation-log-rules.md

**操作描述**: 创建AI操作规范文件夹，包含操作总纲、后端操作规范、前端操作规范、安全边界规范和操作日志规范，使AI在进行操作之前先查询规范文件。

**创建内容**:

1. **README.md** - AI操作总纲
   - 定义AI操作流程（查阅规范→评估影响→执行→记录）
   - 禁止操作清单（绝对禁止和需要用户确认的操作）
   - 规范文件清单和引用
   - 变更记录要求和格式
   - 安全边界和操作优先级

2. **backend-rules.md** - 后端操作规范
   - 操作前检查清单
   - 各模块操作规范（网关、认证、系统服务）
   - 配置文件操作规范
   - 数据库操作规范
   - 服务启动规范
   - Feign调用规范和日志规范

3. **frontend-rules.md** - 前端操作规范
   - 操作前检查清单
   - 页面操作规范（登录、列表、表单）
   - 组件操作规范
   - 路由操作规范
   - 状态管理规范
   - API接口规范和样式规范

4. **safety-rules.md** - 安全边界规范
   - 不可删除的文件和目录
   - 不可修改的核心配置
   - 需要用户确认的操作
   - 环境变量保护
   - 数据库数据保护
   - 代码安全规范和网络安全

5. **operation-log-rules.md** - 操作日志规范
   - 记录时机（必须记录和无需记录的操作）
   - 记录格式和示例
   - 日志文件管理
   - 记录内容要求
   - 特殊操作记录格式（紧急修复、功能开发、代码优化）

**影响范围**:
- 创建新的规范目录，不影响现有功能
- AI后续操作将遵循规范文件执行

**验证结果**:
- 所有规范文件创建成功
- 文件内容完整，格式规范

---

## 问题排查记录

### 问题1：登录失败 - "用户密码不在指定范围"

**原因**: 前端发送的密码被RSA加密后长度超过20个字符，后端密码长度校验失败。

**排查过程**:
1. 使用curl测试后端登录接口，确认后端逻辑正常
2. 通过浏览器开发者工具查看前端发送的请求体
3. 发现前端从Cookie读取了之前加密的密码
4. 确认后端密码长度限制为5-20个字符

**解决方案**: 修改前端代码，确保登录时发送明文密码

### 问题2：验证码接口返回500错误

**原因**: 网关路由配置将 `/code/**` 路由到代码生成服务，与网关自身的验证码接口冲突。

**排查过程**:
1. 测试验证码接口 `/code` 返回500错误
2. 检查路由配置发现 `/code/**` 被路由到 ruoyi-gen 服务
3. 检查网关自身有 RouterFunctionConfiguration 配置了 `/code` 接口
4. 确认路由冲突导致请求无法正确处理

**解决方案**: 将代码生成服务路由改为 `/gen/**`

---

## 验证结果

### 前端登录功能

| 测试项 | 结果 | 说明 |
|--------|------|------|
| 用户名输入 | ✅ | 正常输入admin |
| 密码输入 | ✅ | 正常输入admin123 |
| 登录按钮点击 | ✅ | 成功发起POST请求 |
| 请求体参数 | ✅ | 包含username、password、code、uuid |
| 响应结果 | ✅ | 返回access_token和expires_in |
| 页面跳转 | ✅ | 成功跳转到/index |

### 后端接口测试

| 接口 | 方法 | 状态码 | 结果 |
|------|------|--------|------|
| /auth/login | POST | 200 | ✅ 登录成功 |
| /code | GET | 200 | ✅ 验证码接口正常 |
| /auth/logout | DELETE | 200 | ✅ 退出接口正常 |

---

## 备注

1. 修改网关路由配置后需要重启网关服务
2. 修改前端代码后需要刷新浏览器页面
3. 生产环境建议启用验证码功能
4. 生产环境建议启用前端密码加密传输

---

### 2026-07-31

#### 操作7：修复 Anime.js 示例页面抖动问题

**问题**: Anime.js 示例页面（Timeline、Draggable、SVG、Text、Utilities、Easings）存在动画抖动、跳帧现象。

**根因分析**:
1. **transition 与 requestAnimationFrame 冲突**: 同时使用 CSS transition 和 requestAnimationFrame 会导致动画叠加和冲突
2. **频繁响应式更新**: 在 requestAnimationFrame 回调中频繁修改 Vue 响应式数据，导致大量 DOM 重渲染
3. **缺少 will-change 属性**: 动画元素没有声明 will-change，浏览器无法提前优化
4. **setTimeout 替代 requestAnimationFrame**: 部分动画使用 setTimeout 调度，时序不稳定

**修复策略**:
1. 移除与 requestAnimationFrame 冲突的 transition 属性
2. 添加 will-change 属性提升浏览器渲染性能
3. 使用缓存 DOM 引用直接操作样式，绕过 Vue 响应式系统
4. 使用 requestAnimationFrame 节流事件处理（如拖拽）
5. 使用累积时间替代 Date.now() 计算进度，确保帧间一致性
6. 减少响应式数据更新频率，只在关键状态变化时更新

**修改文件**:

| 文件 | 修改内容 |
|------|----------|
| [timeline/index.vue](file:///Users/zhouyuxi/RouYi/ruoyi-ui/src/views/animejs/timeline/index.vue) | 移除 transition，添加 will-change，缓存 DOM 引用，优化动画循环 |
| [draggable/index.vue](file:///Users/zhouyuxi/RouYi/ruoyi-ui/src/views/animejs/draggable/index.vue) | 移除 transition，添加 will-change，使用 rAF 节流拖拽事件 |
| [svg/index.vue](file:///Users/zhouyuxi/RouYi/ruoyi-ui/src/views/animejs/svg/index.vue) | 移除 transition，添加 will-change，优化时间计算方式 |
| [text/index.vue](file:///Users/zhouyuxi/RouYi/ruoyi-ui/src/views/animejs/text/index.vue) | 添加 will-change，清理 rAF 资源 |
| [utilities/index.vue](file:///Users/zhouyuxi/RouYi/ruoyi-ui/src/views/animejs/utilities/index.vue) | 移除多个 transition，添加 will-change |
| [easings/index.vue](file:///Users/zhouyuxi/RouYi/ruoyi-ui/src/views/animejs/easings/index.vue) | 为动画元素添加 will-change 属性 |

**具体优化细节**:

1. **Timeline 页面**:
   - 将 `boxStates` 改为 `_boxStates`（非响应式），直接操作避免触发 Vue 更新
   - 缓存 DOM 引用到 `_domRefs`，减少 `this.$refs` 查询开销
   - 进度更新取整判断，避免每帧触发响应式更新
   - 关键状态变化（如阶段切换）才更新响应式数据

2. **Draggable 页面**:
   - 使用 `requestAnimationFrame` 节流 mousemove 事件
   - 拖拽更新批量执行，减少响应式更新次数

3. **SVG 页面**:
   - 使用累积时间 + deltaTime 替代 Date.now()，避免时间跳变
   - 保留 requestAnimationFrame 持续调度，移除 transition 依赖

---

## 性能优化最佳实践总结

1. **单一动画机制**: 选择 CSS transition 或 JavaScript requestAnimationFrame 其中一种，不要混用
2. **声明 will-change**: 对动画元素提前声明 `will-change: transform, opacity`
3. **直接 DOM 操作**: 在高频动画中，使用缓存的 DOM 引用直接操作样式
4. **事件节流**: 使用 requestAnimationFrame 节流高频事件（如 mousemove、scroll）
5. **减少响应式更新**: 只在必要时更新 Vue 响应式数据，使用非响应式对象记录动画中间状态

---

### 2026-07-31

#### 操作8：添加 Anime.js 缺失示例模块

**需求**: 将 Anime.js 文档中所有示例都添加到项目中，包括之前缺失的模块。

**新增模块**:

| 模块 | 页面路径 | 功能描述 |
|------|----------|----------|
| Animatable | [animatable/index.vue](file:///Users/zhouyuxi/RouYi/ruoyi-ui/src/views/animejs/animatable/index.vue) | 鼠标跟随、属性读取设置、批量属性动画、性能对比 |
| Layout | [layout/index.vue](file:///Users/zhouyuxi/RouYi/ruoyi-ui/src/views/animejs/layout/index.vue) | 网格布局切换、列表/网格视图、交错布局、动态添加移除 |
| Scope | [scope/index.vue](file:///Users/zhouyuxi/RouYi/ruoyi-ui/src/views/animejs/scope/index.vue) | 媒体查询响应、默认参数共享、根元素指定、批量回退 |
| Events | [events/index.vue](file:///Users/zhouyuxi/RouYi/ruoyi-ui/src/views/animejs/events/index.vue) | 滚动触发动画、滚动进度同步、滚动进入/离开 |
| WAAPI | [waapi/index.vue](file:///Users/zhouyuxi/RouYi/ruoyi-ui/src/views/animejs/waapi/index.vue) | 基础WAAPI、文字分解、关键帧、链式调用、性能对比 |
| Engine | [engine/index.vue](file:///Users/zhouyuxi/RouYi/ruoyi-ui/src/views/animejs/engine/index.vue) | 速度控制、帧率控制、精度控制、后台暂停、时间单位、执行顺序 |
| Adapters | [adapters/index.vue](file:///Users/zhouyuxi/RouYi/ruoyi-ui/src/views/animejs/adapters/index.vue) | Three.js适配器、Canvas适配器、自定义对象适配器、属性解析器 |

**菜单更新**:
- 更新 [animejs_full_menu.sql](file:///Users/zhouyuxi/RouYi/sql/animejs_full_menu.sql) 添加 7 个新菜单 (3090-3096)
- 包含菜单授权配置

**使用说明**:
1. 执行 `sql/animejs_full_menu.sql` 导入菜单数据
2. 重启系统服务和网关服务
3. 清理 Redis 缓存
4. 重新登录系统查看左侧 Anime.js 示例菜单

**API 参考**:
每个页面底部都包含 API 参考表格，展示对应模块的主要方法、参数和用法。

---

## Anime.js 完整示例模块总结

### 已完成模块 (共 15 个)

1. **FPS 参数** - 帧率控制参数示例
2. **Timer 计时器** - 延迟、持续时间、循环等参数
3. **Animation 动画** - CSS选择器、关键帧、缓动函数
4. **Timeline 时间轴** - 多动画序列、时间控制和同步
5. **Draggable 拖拽** - 拖拽方向、吸附、释放动画
6. **SVG 动画** - morphTo、描边动画、路径运动
7. **Text 文本** - splitText、scrambleText、打字机效果
8. **Utilities 工具** - stagger()、$()、get()、set()
9. **Easings 缓动** - 各种缓动函数效果
10. **Animatable** - 可动画属性对象，高性能动画
11. **Layout 布局** - 自动布局动画、网格切换
12. **Scope 作用域** - 媒体查询响应、默认参数
13. **Events 事件** - 滚动触发动画
14. **WAAPI** - Web Animation API 高性能动画
15. **Engine 引擎** - 全局参数控制
16. **Adapters 适配器** - Three.js、自定义适配器

### 核心特性覆盖

- ✅ 基础动画 (animate, createTimer, createTimeline)
- ✅ 属性动画 (transform, opacity, colors)
- ✅ 时间控制 (delay, duration, loop, alternate)
- ✅ 缓动函数 (ease in/out, elastic, back)
- ✅ 交错动画 (stagger time/value)
- ✅ SVG 动画 (morph, stroke, motion)
- ✅ 文字动画 (split, scramble, typewriter)
- ✅ 滚动触发 (onScroll)
- ✅ Web Animation API (waapi.animate)
- ✅ 引擎参数 (speed, fps, precision)
- ✅ 适配器 (Three.js, custom)
- ✅ 响应式设计 (Scope mediaQueries)