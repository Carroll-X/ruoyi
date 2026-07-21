# RuoYi UI 前端学习指南

## 一、学习路线

### 阶段一：基础环境搭建（1-2天）

**学习目标**: 搭建前端开发环境，成功运行项目

**学习内容**:

| 序号 | 内容 | 学习方式 |
|------|------|----------|
| 1 | Node.js 安装与配置 | 官网下载（14+版本），配置环境变量 |
| 2 | npm/yarn 包管理工具 | 理解npm命令：install、run、build |
| 3 | Vue CLI 安装 | 全局安装Vue CLI |
| 4 | VS Code 配置 | 安装Vue相关插件（Vetur/Volar） |
| 5 | 项目依赖安装 | 执行npm install安装依赖 |

**实践任务**:
1. 安装Node.js并配置环境变量
2. 使用VS Code打开项目
3. 安装项目依赖
4. 启动开发服务器

**检查点**:
- 开发服务器启动成功（http://localhost:80）
- 能看到登录页面
- 浏览器控制台无报错

---

### 阶段二：项目结构与核心概念（2-3天）

**学习目标**: 理解前端项目结构和核心概念

**学习内容**:

| 序号 | 内容 | 学习方式 |
|------|------|----------|
| 1 | Vue 2.6 基础 | 理解Vue实例、组件、模板语法 |
| 2 | 项目目录结构 | 理解src目录下各文件夹的职责 |
| 3 | package.json | 理解项目依赖和脚本命令 |
| 4 | Vue Router | 理解路由配置和导航守卫 |
| 5 | Vuex | 理解状态管理和模块化 |

**实践任务**:
1. 查看项目目录结构
2. 理解package.json中的依赖
3. 查看路由配置文件
4. 理解Vuex模块结构

**检查点**:
- 能说出各目录的职责
- 理解路由配置方式
- 理解状态管理模块

---

### 阶段三：登录功能深入（2-3天）

**学习目标**: 深入理解登录流程和认证机制

**学习内容**:

| 序号 | 内容 | 学习方式 |
|------|------|----------|
| 1 | 登录页面结构 | 学习login.vue的组件结构 |
| 2 | 表单验证 | 学习Element UI的表单验证规则 |
| 3 | 密码加密 | 学习jsencrypt的RSA加密 |
| 4 | Token存储 | 学习Token在Cookie中的存储 |
| 5 | 路由守卫 | 学习permission.js的导航守卫 |

**实践任务**:
1. 修改登录页面样式
2. 添加新的表单验证规则
3. 理解登录请求的完整流程
4. 测试Token的存储和使用

**关键文件**:
- [login.vue](file:///Users/zhouyuxi/RouYi/ruoyi-ui/src/views/login.vue)
- [store/modules/user.js](file:///Users/zhouyuxi/RouYi/ruoyi-ui/src/store/modules/user.js)
- [permission.js](file:///Users/zhouyuxi/RouYi/ruoyi-ui/src/permission.js)

---

### 阶段四：页面布局与组件（3-4天）

**学习目标**: 理解页面布局和组件使用

**学习内容**:

| 序号 | 内容 | 学习方式 |
|------|------|----------|
| 1 | 布局组件 | 学习Layout/index.vue的布局结构 |
| 2 | 侧边栏 | 学习Sidebar组件的菜单渲染 |
| 3 | 顶部导航 | 学习Navbar组件的用户信息展示 |
| 4 | 标签页 | 学习TagsView组件的标签管理 |
| 5 | 面包屑 | 学习Breadcrumb组件的路径展示 |

**实践任务**:
1. 修改侧边栏菜单样式
2. 添加自定义顶部导航元素
3. 理解布局组件的通信方式

**关键文件**:
- [Layout/index.vue](file:///Users/zhouyuxi/RouYi/ruoyi-ui/src/layout/index.vue)
- [Sidebar/index.vue](file:///Users/zhouyuxi/RouYi/ruoyi-ui/src/layout/components/Sidebar/index.vue)
- [Navbar/index.vue](file:///Users/zhouyuxi/RouYi/ruoyi-ui/src/layout/components/Navbar/index.vue)

---

### 阶段五：业务页面开发（3-5天）

**学习目标**: 掌握业务页面的开发流程

**学习内容**:

| 序号 | 内容 | 学习方式 |
|------|------|----------|
| 1 | 列表页面 | 学习用户列表页的表格和搜索 |
| 2 | 表单页面 | 学习新增/编辑表单的开发 |
| 3 | Element UI组件 | 学习常用组件：Table、Form、Dialog、Pagination |
| 4 | API调用 | 学习使用axios调用后端接口 |
| 5 | Mock数据 | 学习使用Mock进行前端调试 |

**实践任务**:
1. 创建一个新的列表页面
2. 创建新增/编辑表单
3. 实现分页查询功能

**关键文件**:
- [user/index.vue](file:///Users/zhouyuxi/RouYi/ruoyi-ui/src/views/system/user/index.vue)
- [api/system/user.js](file:///Users/zhouyuxi/RouYi/ruoyi-ui/src/api/system/user.js)

---

### 阶段六：状态管理深入（2-3天）

**学习目标**: 深入理解Vuex状态管理

**学习内容**:

| 序号 | 内容 | 学习方式 |
|------|------|----------|
| 1 | Vuex核心概念 | 理解state、mutation、action、getter |
| 2 | 用户模块 | 学习store/modules/user.js |
| 3 | 应用模块 | 学习store/modules/app.js |
| 4 | 权限模块 | 学习store/modules/permission.js |
| 5 | 模块化 | 理解Vuex模块划分和命名空间 |

**实践任务**:
1. 添加新的Vuex模块
2. 实现状态的增删改查
3. 理解模块间的通信

**关键文件**:
- [store/index.js](file:///Users/zhouyuxi/RouYi/ruoyi-ui/src/store/index.js)
- [store/modules/user.js](file:///Users/zhouyuxi/RouYi/ruoyi-ui/src/store/modules/user.js)
- [store/modules/app.js](file:///Users/zhouyuxi/RouYi/ruoyi-ui/src/store/modules/app.js)

---

### 阶段七：API接口封装（2-3天）

**学习目标**: 理解API接口的封装和使用

**学习内容**:

| 序号 | 内容 | 学习方式 |
|------|------|----------|
| 1 | axios封装 | 学习request.js的拦截器配置 |
| 2 | API模块划分 | 学习api目录下的模块组织 |
| 3 | 请求方法 | 学习get、post、put、delete的使用 |
| 4 | 响应处理 | 学习响应数据的统一处理 |
| 5 | 错误处理 | 学习错误提示和重定向 |

**实践任务**:
1. 添加新的API接口
2. 修改拦截器逻辑
3. 测试接口调用

**关键文件**:
- [utils/request.js](file:///Users/zhouyuxi/RouYi/ruoyi-ui/src/utils/request.js)
- [api/system/user.js](file:///Users/zhouyuxi/RouYi/ruoyi-ui/src/api/system/user.js)

---

### 阶段八：扩展开发实战（5-7天）

**学习目标**: 独立开发新功能页面

**学习内容**:

| 序号 | 内容 | 学习方式 |
|------|------|----------|
| 1 | 添加新路由 | 在router/index.js中添加路由 |
| 2 | 创建页面组件 | 创建新的Vue页面组件 |
| 3 | 配置菜单 | 在后端菜单管理中配置菜单 |
| 4 | 对接后端接口 | 调用后端API获取数据 |
| 5 | 权限控制 | 配置页面权限 |

**实践任务**:
1. 创建一个完整的业务页面（如订单管理）
2. 实现列表、新增、编辑、删除功能
3. 配置菜单和权限
4. 完成前后端对接

---

## 二、核心知识点

### 2.1 Vue 2.6 基础语法

| 语法 | 作用 | 示例 |
|------|------|------|
| v-model | 双向数据绑定 | `<input v-model="username">` |
| v-if/v-show | 条件渲染 | `<div v-if="visible">内容</div>` |
| v-for | 列表渲染 | `<li v-for="item in list" :key="item.id">{{ item.name }}</li>` |
| v-bind | 属性绑定 | `<div :class="className"></div>` |
| v-on | 事件绑定 | `<button @click="handleClick">点击</button>` |
| {{ }} | 插值表达式 | `<span>{{ message }}</span>` |
| :key | 列表key | `<div v-for="item in list" :key="item.id">` |

### 2.2 Vue 生命周期

| 钩子 | 时机 | 用途 |
|------|------|------|
| beforeCreate | 实例创建前 | 初始化前准备 |
| created | 实例创建后 | 数据初始化、API调用 |
| beforeMount | 挂载前 | DOM操作前 |
| mounted | 挂载后 | DOM操作、初始化第三方库 |
| beforeUpdate | 更新前 | 数据更新前操作 |
| updated | 更新后 | 数据更新后操作 |
| beforeDestroy | 销毁前 | 清理资源 |
| destroyed | 销毁后 | 清理完成 |

### 2.3 Vue 组件通信

| 方式 | 适用场景 | 示例 |
|------|----------|------|
| props | 父传子 | `<Child :data="parentData">` |
| $emit | 子传父 | `this.$emit('event', data)` |
| $parent/$children | 父子直接访问 | `this.$parent.method()` |
| $refs | 父访问子组件 | `this.$refs.child.method()` |
| Vuex | 全局状态管理 | `this.$store.state.user` |
| EventBus | 任意组件通信 | `bus.$emit('event', data)` |

### 2.4 Element UI 常用组件

| 组件 | 用途 | 示例 |
|------|------|------|
| el-form | 表单 | `<el-form :model="form">` |
| el-form-item | 表单项 | `<el-form-item label="名称">` |
| el-input | 输入框 | `<el-input v-model="form.name">` |
| el-select | 下拉选择 | `<el-select v-model="form.type">` |
| el-table | 表格 | `<el-table :data="tableData">` |
| el-table-column | 表格列 | `<el-table-column prop="name">` |
| el-dialog | 弹窗 | `<el-dialog :visible.sync="dialogVisible">` |
| el-button | 按钮 | `<el-button type="primary">确定</el-button>` |
| el-pagination | 分页 | `<el-pagination @size-change="handleSizeChange">` |
| el-message | 消息提示 | `this.$message.success('成功')` |

### 2.5 Vue Router

| 概念 | 说明 | 示例 |
|------|------|------|
| 路由配置 | 定义路由规则 | `{ path: '/user', component: User }` |
| 嵌套路由 | 子路由 | `children: [{ path: 'list', component: UserList }]` |
| 动态路由 | 参数传递 | `{ path: '/user/:id', component: UserDetail }` |
| 路由守卫 | 权限控制 | `router.beforeEach((to, from, next) => {})` |
| 编程式导航 | JS跳转 | `this.$router.push('/user')` |

### 2.6 Vuex

| 概念 | 说明 | 示例 |
|------|------|------|
| state | 状态 | `this.$store.state.user.name` |
| mutation | 修改状态 | `this.$store.commit('SET_NAME', name)` |
| action | 异步操作 | `this.$store.dispatch('getUserInfo')` |
| getter | 派生状态 | `this.$store.getters.userName` |
| module | 模块化 | `modules: { user, app }` |

---

## 三、常用调试技巧

### 3.1 浏览器控制台调试

```javascript
console.log('调试信息:', data);
console.warn('警告信息');
console.error('错误信息');
console.table(arrayData);
console.time('计时开始');
// 代码执行
console.timeEnd('计时开始');
```

### 3.2 Vue DevTools

1. 安装Vue DevTools浏览器插件
2. 在浏览器中打开开发者工具
3. 切换到Vue标签页
4. 可以查看组件树、状态、props等

### 3.3 VS Code调试

1. 安装Debugger for Chrome插件
2. 配置launch.json
3. 设置断点（点击行号旁边）
4. 启动调试模式

### 3.4 接口测试

使用axios直接调用接口：
```javascript
import request from '@/utils/request'

request({
  url: '/system/user/list',
  method: 'get',
  params: { pageNum: 1, pageSize: 10 }
}).then(res => {
  console.log(res.data)
})
```

---

## 四、常见问题

### 4.1 项目无法启动

**可能原因**:
- Node.js版本不兼容
- 依赖安装失败
- 端口被占用

**解决方案**:
1. 检查Node.js版本：`node -v`
2. 重新安装依赖：`rm -rf node_modules && npm install`
3. 检查端口占用：`lsof -i :80`

### 4.2 页面白屏

**可能原因**:
- JS报错
- 路由配置错误
- 权限问题

**解决方案**:
1. 打开浏览器控制台查看错误
2. 检查路由配置
3. 检查权限配置

### 4.3 接口请求失败

**可能原因**:
- 后端服务未启动
- 网关路由配置错误
- Token失效

**解决方案**:
1. 检查后端服务状态
2. 检查网关路由
3. 重新登录获取Token

### 4.4 样式不生效

**可能原因**:
- CSS引入错误
- 样式优先级问题
- 组件样式隔离

**解决方案**:
1. 检查CSS文件引入
2. 使用更具体的选择器
3. 使用/deep/穿透样式隔离

---

## 五、学习资源

### 5.1 官方文档

| 资源 | 链接 |
|------|------|
| Vue 2官方文档 | https://cn.vuejs.org/v2/guide/ |
| Vue Router官方文档 | https://router.vuejs.org/zh/ |
| Vuex官方文档 | https://vuex.vuejs.org/zh/ |
| Element UI官方文档 | https://element.eleme.cn/2.15/#/zh-CN |
| axios官方文档 | https://axios-http.com/zh/docs/intro |

### 5.2 视频教程

| 资源 | 说明 |
|------|------|
| B站 Vue教程 | 搜索"Vue2入门教程" |
| B站 Element UI教程 | 搜索"Element UI实战" |
| B站 RuoYi前端教程 | 搜索"RuoYi前端开发" |

### 5.3 书籍推荐

| 书籍 | 作者 |
|------|------|
| 《Vue.js设计与实现》 | 霍春阳 |
| 《深入浅出Vue.js》 | 刘博文 |
| 《Vue.js实战》 | 梁灏 |

---

## 六、学习建议

### 6.1 学习方法

1. **先跑通项目**：确保项目能正常运行
2. **理解流程**：从登录开始，理解完整的页面跳转和数据流动
3. **模仿实践**：先模仿现有页面，再尝试修改和扩展
4. **逐步深入**：从简单页面到复杂功能

### 6.2 实践建议

1. **修改现有页面**：修改样式、添加验证规则
2. **创建新页面**：创建简单的列表页和表单页
3. **调试问题**：通过控制台和Vue DevTools调试
4. **阅读源码**：深入阅读核心组件的源码

### 6.3 注意事项

1. **版本兼容**：注意Vue 2和Vue 3的差异
2. **代码规范**：遵循项目的代码规范
3. **性能优化**：注意组件渲染和接口调用的性能
4. **安全意识**：注意XSS防护和数据验证

---

## 七、学习进度表

| 周数 | 学习内容 | 目标 |
|------|----------|------|
| 第1周 | 环境搭建、项目结构 | 成功运行项目 |
| 第2周 | 登录功能、路由守卫 | 理解认证流程 |
| 第3周 | 页面布局、组件通信 | 理解布局结构 |
| 第4周 | 业务页面、API调用 | 掌握页面开发 |
| 第5周 | 扩展开发实战 | 独立开发新功能 |

---

## 八、总结

学习RuoYi UI前端需要循序渐进，从环境搭建开始，逐步深入理解Vue框架和Element UI组件的使用。建议按照本指南的学习路线，结合官方文档和实践，逐步掌握前端开发技能。

**关键步骤**:
1. 搭建环境，运行项目
2. 理解流程，追踪数据流动
3. 深入源码，理解核心逻辑
4. 实践扩展，开发新功能

祝你学习顺利！