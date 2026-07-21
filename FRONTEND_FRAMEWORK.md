# RuoYi UI 前端框架文档

## 一、技术栈

| 分类 | 技术 | 版本 | 说明 |
|------|------|------|------|
| 语言 | JavaScript | ES6+ | 前端开发语言 |
| 框架 | Vue | 2.6.x | 前端框架 |
| UI组件库 | Element UI | 2.15.x | 组件库 |
| 构建工具 | Vue CLI | 4.x | 项目构建工具 |
| 路由 | Vue Router | 3.x | 路由管理 |
| 状态管理 | Vuex | 3.x | 状态管理 |
| HTTP客户端 | Axios | 0.27.x | HTTP请求 |
| 样式 | SCSS | - | CSS预处理器 |
| 图标 | Element Icons | - | 图标库 |

---

## 二、项目结构

```
ruoyi-ui/
├── public/                    # 静态资源
│   ├── index.html            # HTML入口
│   ├── favicon.ico           # 网站图标
│   └── styles/               # 全局样式
├── src/                      # 源代码
│   ├── api/                  # API接口定义
│   │   ├── login.js          # 登录相关接口
│   │   ├── menu.js           # 菜单相关接口
│   │   ├── system/           # 系统管理接口
│   │   │   ├── user.js       # 用户管理接口
│   │   │   ├── role.js       # 角色管理接口
│   │   │   ├── menu.js       # 菜单管理接口
│   │   │   └── dept.js       # 部门管理接口
│   │   ├── monitor/          # 系统监控接口
│   │   └── tool/             # 工具接口
│   ├── assets/               # 静态资源
│   │   ├── icons/            # SVG图标
│   │   ├── images/           # 图片
│   │   ├── logo/             # Logo
│   │   └── styles/           # 样式文件
│   ├── components/           # 公共组件
│   │   ├── Breadcrumb/       # 面包屑导航
│   │   ├── Pagination/       # 分页组件
│   │   ├── FileUpload/       # 文件上传组件
│   │   ├── ImageUpload/      # 图片上传组件
│   │   └── SvgIcon/          # SVG图标组件
│   ├── directive/            # 自定义指令
│   │   ├── permission/       # 权限指令
│   │   └── dialog/           # 对话框指令
│   ├── layout/               # 布局组件
│   │   ├── components/       # 布局子组件
│   │   │   ├── Sidebar/      # 侧边栏
│   │   │   ├── Navbar/       # 导航栏
│   │   │   └── TagsView/     # 标签页
│   │   └── index.vue         # 布局入口
│   ├── router/               # 路由配置
│   │   └── index.js          # 路由定义
│   ├── store/                # 状态管理
│   │   ├── modules/          # 模块状态
│   │   │   ├── user.js       # 用户状态
│   │   │   ├── permission.js # 权限状态
│   │   │   ├── app.js        # 应用状态
│   │   │   └── settings.js   # 设置状态
│   │   ├── getters.js        # 全局getters
│   │   └── index.js          # store入口
│   ├── utils/                # 工具函数
│   │   ├── request.js        # Axios封装
│   │   ├── auth.js           # 认证工具
│   │   ├── ruoyi.js          # 通用工具
│   │   ├── jsencrypt.js      # RSA加密工具
│   │   └── permission.js     # 权限判断工具
│   ├── views/                # 页面视图
│   │   ├── login.vue         # 登录页
│   │   ├── index.vue         # 首页
│   │   ├── dashboard/        # 仪表盘
│   │   ├── system/           # 系统管理页面
│   │   ├── monitor/          # 系统监控页面
│   │   └── tool/             # 工具页面
│   ├── App.vue               # 根组件
│   ├── main.js               # 入口文件
│   └── permission.js         # 权限拦截
├── .env.development          # 开发环境配置
├── .env.production           # 生产环境配置
├── vue.config.js             # Vue配置
├── package.json              # 依赖配置
└── babel.config.js           # Babel配置
```

---

## 三、核心模块说明

### 3.1 入口文件 (main.js)

**职责**:
- 初始化Vue实例
- 引入全局组件和样式
- 配置路由和状态管理

```javascript
import Vue from 'vue'
import App from './App.vue'
import router from './router'
import store from './store'
import './permission'

new Vue({
  router,
  store,
  render: h => h(App)
}).$mount('#app')
```

---

### 3.2 路由配置 (router/index.js)

**职责**:
- 定义路由规则
- 配置路由守卫

**路由结构**:

| 路径 | 组件 | 说明 |
|------|------|------|
| `/login` | login.vue | 登录页 |
| `/index` | index.vue | 首页 |
| `/system/user` | system/user/index.vue | 用户管理 |
| `/system/role` | system/role/index.vue | 角色管理 |
| `/system/menu` | system/menu/index.vue | 菜单管理 |
| `/monitor/online` | monitor/online/index.vue | 在线用户 |

---

### 3.3 状态管理 (store/)

**核心模块**:

| 模块 | 说明 | 关键字段 |
|------|------|----------|
| [user.js](file:///Users/zhouyuxi/RouYi/ruoyi-ui/src/store/modules/user.js) | 用户状态 | token, userInfo, roles |
| [permission.js](file:///Users/zhouyuxi/RouYi/ruoyi-ui/src/store/modules/permission.js) | 权限状态 | routes, dynamicRoutes |
| [app.js](file:///Users/zhouyuxi/RouYi/ruoyi-ui/src/store/modules/app.js) | 应用状态 | sidebar, device |
| [settings.js](file:///Users/zhouyuxi/RouYi/ruoyi-ui/src/store/modules/settings.js) | 设置状态 | theme, layout |

**用户状态流程**:
1. 登录成功 → 存储Token到Cookie
2. 获取用户信息 → 存储用户信息到store
3. 获取权限菜单 → 生成动态路由

---

### 3.4 HTTP请求封装 (utils/request.js)

**职责**:
- Axios实例配置
- 请求拦截器（添加Token）
- 响应拦截器（处理错误）
- 统一错误处理

**核心配置**:

| 配置项 | 值 | 说明 |
|--------|------|------|
| baseURL | `/dev-api` | 开发环境代理路径 |
| timeout | 10000 | 请求超时时间 |
| headers | `Content-Type: application/json` | 请求头 |

**请求拦截**:
```javascript
service.interceptors.request.use(config => {
  const isToken = (config.headers || {}).isToken === false
  if (getToken() && !isToken) {
    config.headers['Authorization'] = 'Bearer ' + getToken()
  }
  return config
})
```

**响应拦截**:
```javascript
service.interceptors.response.use(res => {
  const code = res.data.code || 200
  if (code === 401) {
    // 未授权，跳转登录页
    store.dispatch('LogOut').then(() => {
      location.href = '/index'
    })
  }
  return res.data
})
```

---

### 3.5 认证工具 (utils/auth.js)

**职责**:
- Token的存储和读取
- Cookie操作

**方法**:

| 方法 | 说明 |
|------|------|
| `getToken()` | 获取Token |
| `setToken(token)` | 设置Token |
| `removeToken()` | 删除Token |
| `getExpiresIn()` | 获取过期时间 |

---

### 3.6 权限拦截 (permission.js)

**职责**:
- 路由导航守卫
- 权限验证
- 动态路由生成

**流程**:
1. 检查是否有Token
2. 有Token → 检查是否已获取用户信息
3. 无Token → 跳转登录页
4. 获取用户信息 → 生成动态路由 → 跳转目标页面

---

### 3.7 布局组件 (layout/)

**结构**:

```
layout/
├── index.vue          # 主布局
├── components/
│   ├── Sidebar/       # 侧边栏导航
│   ├── Navbar/        # 顶部导航栏
│   ├── TagsView/      # 标签页
│   ├── AppMain.vue    # 主内容区
│   └── Copyright/     # 版权信息
```

**侧边栏**:
- 动态渲染菜单
- 支持多级菜单
- 支持菜单折叠/展开

**标签页**:
- 记录已打开的页面
- 支持关闭单个/全部标签
- 支持刷新标签页

---

### 3.8 API接口定义 (api/)

**结构**:

```
api/
├── login.js           # 登录接口
├── menu.js            # 菜单接口
├── system/
│   ├── user.js        # 用户管理
│   ├── role.js        # 角色管理
│   ├── menu.js        # 菜单管理
│   ├── dept.js        # 部门管理
│   ├── dict/          # 字典管理
│   └── config.js      # 系统配置
├── monitor/
│   ├── online.js      # 在线用户
│   ├── job.js         # 定时任务
│   └── jobLog.js      # 任务日志
└── tool/
    └── gen.js         # 代码生成
```

**接口定义示例**:

```javascript
import request from '@/utils/request'

export function getUserList(params) {
  return request({
    url: '/system/user/list',
    method: 'get',
    params
  })
}
```

---

## 四、页面说明

### 4.1 登录页 (views/login.vue)

**功能**:
- 用户名密码输入
- 验证码验证（可选）
- 记住密码
- 登录请求

**登录流程**:
1. 用户输入用户名密码
2. 前端验证表单
3. 发送POST请求到 `/auth/login`
4. 获取Token
5. 存储Token到Cookie
6. 跳转首页

---

### 4.2 首页 (views/index.vue)

**功能**:
- 仪表盘统计
- 快捷操作
- 系统公告

---

### 4.3 系统管理页面

**用户管理**:
- 用户列表展示
- 用户新增/编辑/删除
- 角色分配
- 状态管理

**角色管理**:
- 角色列表展示
- 角色新增/编辑/删除
- 权限分配

**菜单管理**:
- 菜单树展示
- 菜单新增/编辑/删除
- 权限配置

---

## 五、样式系统

### 5.1 样式文件结构

```
assets/styles/
├── index.scss         # 主样式入口
├── variables.scss     # 变量定义
├── element-variables.scss # Element UI变量
├── mixin.scss         # 混合宏
├── ruoyi.scss         # 系统样式
├── sidebar.scss       # 侧边栏样式
└── transition.scss    # 过渡动画
```

### 5.2 主题变量

| 变量 | 说明 | 默认值 |
|------|------|--------|
| `$primary-color` | 主色调 | #409EFF |
| `$success-color` | 成功色 | #67C23A |
| `$warning-color` | 警告色 | #E6A23C |
| `$danger-color` | 危险色 | #F56C6C |
| `$info-color` | 信息色 | #909399 |

---

## 六、构建与部署

### 6.1 开发模式

```bash
cd ruoyi-ui
npm install
npm run dev
```

**访问地址**: http://localhost:80

### 6.2 生产构建

```bash
npm run build
```

**输出目录**: `dist/`

### 6.3 代理配置

**文件**: [vue.config.js](file:///Users/zhouyuxi/RouYi/ruoyi-ui/vue.config.js)

```javascript
devServer: {
  proxy: {
    '/dev-api': {
      target: 'http://localhost:8080',
      changeOrigin: true,
      pathRewrite: {
        '^/dev-api': ''
      }
    }
  }
}
```

---

## 七、环境配置

### 7.1 开发环境 (.env.development)

```bash
VUE_APP_TITLE = 若依管理系统
ENV = 'development'
VUE_APP_BASE_API = '/dev-api'
```

### 7.2 生产环境 (.env.production)

```bash
VUE_APP_TITLE = 若依管理系统
ENV = 'production'
VUE_APP_BASE_API = '/'
```

---

## 八、扩展开发

### 8.1 添加新页面

1. 在 `views/` 下创建页面组件
2. 在 `api/` 下定义接口
3. 在路由中添加路由规则
4. 在菜单管理中添加菜单

### 8.2 添加新组件

1. 在 `components/` 下创建组件
2. 在需要的页面中引入并使用

### 8.3 添加新接口

1. 在 `api/` 下创建接口文件
2. 使用 `request` 封装请求

---

## 九、性能优化

### 9.1 路由懒加载

```javascript
const User = () => import('@/views/system/user/index.vue')
```

### 9.2 组件按需加载

Element UI组件按需引入

### 9.3 Gzip压缩

生产构建时自动生成gzip文件

### 9.4 图片优化

- 使用合适的图片格式
- 压缩图片大小

---

## 十、常用命令

```bash
# 安装依赖
npm install

# 开发模式
npm run dev

# 生产构建
npm run build

# 代码检查
npm run lint

# 单元测试
npm run test:unit
```

---

## 十一、浏览器兼容性

| 浏览器 | 版本 | 支持情况 |
|--------|------|----------|
| Chrome | 60+ | ✅ |
| Firefox | 55+ | ✅ |
| Safari | 12+ | ✅ |
| Edge | 79+ | ✅ |
| IE | 11+ | ⚠️ 部分支持 |