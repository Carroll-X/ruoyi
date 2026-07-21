# AI 前端操作规范

## 一、操作前检查清单

### 1.1 通用检查

| 序号 | 检查项 | 说明 |
|------|--------|------|
| 1 | 查阅开发规范 | 阅读 ../FRONTEND_STANDARDS.md |
| 2 | 查阅框架文档 | 阅读 ../FRONTEND_FRAMEWORK.md |
| 3 | 确认操作范围 | 确定涉及的页面和组件 |
| 4 | 检查依赖状态 | 确认npm依赖是否安装 |
| 5 | 备份重要文件 | 修改前备份关键配置文件 |

### 1.2 代码修改检查

| 序号 | 检查项 | 说明 |
|------|--------|------|
| 1 | 命名规范 | 遵循小驼峰/大驼峰命名规则 |
| 2 | 组件结构 | 遵循template→script→style顺序 |
| 3 | 响应式数据 | 使用Vue响应式语法 |
| 4 | 错误处理 | 添加try-catch和错误提示 |
| 5 | 性能优化 | 避免不必要的计算和渲染 |

---

## 二、页面操作规范

### 2.1 登录页面

**操作规范**:
- 修改登录逻辑前，理解完整的认证流程
- 修改表单验证规则时，确保后端校验一致
- 修改密码加密方式时，确保前后端兼容

**关键文件**:
- `ruoyi-ui/src/views/login.vue`
- `ruoyi-ui/src/store/modules/user.js`

**禁止操作**:
- 禁止移除Token存储逻辑
- 禁止修改登录接口地址

**需要用户确认的操作**:
- 修改登录表单字段
- 修改验证码逻辑
- 修改密码加密方式

### 2.2 列表页面

**操作规范**:
- 列表页面使用el-table组件
- 分页使用el-pagination组件
- 搜索表单使用el-form组件
- 操作按钮使用el-button组件

**示例结构**:
```vue
<template>
  <div class="app-container">
    <el-form :model="queryParams" ref="queryForm" inline>
      <!-- 搜索条件 -->
    </el-form>
    <el-table :data="tableData" v-loading="loading">
      <!-- 表格列 -->
    </el-table>
    <el-pagination @size-change="handleSizeChange" @current-change="handleCurrentChange" />
  </div>
</template>
```

### 2.3 表单页面

**操作规范**:
- 新增/编辑使用同一个弹窗（el-dialog）
- 表单验证使用rules规则
- 提交前校验表单（this.$refs.form.validate()）

**示例结构**:
```vue
<template>
  <el-dialog :title="title" :visible.sync="open" width="500px">
    <el-form :model="form" ref="form" :rules="rules">
      <!-- 表单项 -->
    </el-form>
    <div slot="footer">
      <el-button @click="cancel">取消</el-button>
      <el-button type="primary" @click="submitForm">确定</el-button>
    </div>
  </el-dialog>
</template>
```

---

## 三、组件操作规范

### 3.1 组件结构

**操作规范**:
- 组件文件使用大驼峰命名（LoginForm.vue）
- 组件名称与文件名一致
- 组件内部结构：template → script → style

**示例**:
```vue
<template>
  <div class="login-form">
    <!-- HTML结构 -->
  </div>
</template>

<script>
export default {
  name: 'LoginForm',
  components: {},
  props: {},
  data() {
    return {}
  },
  computed: {},
  watch: {},
  created() {},
  mounted() {},
  methods: {}
}
</script>

<style scoped>
.login-form {
  /* 样式 */
}
</style>
```

### 3.2 组件通信

**操作规范**:
- 父传子使用props
- 子传父使用$emit
- 全局状态使用Vuex
- 跨组件通信使用EventBus或Vuex

**示例**:
```vue
<!-- 父组件 -->
<ChildComponent :data="parentData" @update="handleUpdate" />

<!-- 子组件 -->
<script>
export default {
  props: {
    data: {
      type: Object,
      required: true
    }
  },
  methods: {
    handleClick() {
      this.$emit('update', newData)
    }
  }
}
</script>
```

### 3.3 公共组件

**操作规范**:
- 公共组件放在src/components/目录下
- 可复用组件封装为独立组件
- 组件命名使用PascalCase

**常用公共组件**:
- Pagination（分页组件）
- FileUpload（文件上传）
- ImageUpload（图片上传）
- DictData（字典数据）
- RightToolbar（右侧工具栏）

---

## 四、路由操作规范

### 4.1 路由配置

**操作规范**:
- 路由配置放在src/router/index.js
- 使用嵌套路由组织页面
- 添加路由时，配置meta信息（title, icon, permission）
- 动态路由由后端返回

**示例**:
```javascript
{
  path: '/system',
  component: Layout,
  redirect: '/system/user',
  name: 'System',
  meta: { title: '系统管理', icon: 'system' },
  children: [
    {
      path: 'user',
      name: 'User',
      component: () => import('@/views/system/user/index'),
      meta: { title: '用户管理', icon: 'user', perm: 'system:user:list' }
    }
  ]
}
```

### 4.2 路由守卫

**操作规范**:
- 路由守卫放在src/permission.js
- 登录拦截使用router.beforeEach
- 权限校验使用Vuex store

**禁止操作**:
- 禁止移除登录拦截逻辑
- 禁止修改Token验证逻辑

**需要用户确认的操作**:
- 修改路由守卫逻辑
- 修改权限校验规则

---

## 五、状态管理规范

### 5.1 Vuex模块

**操作规范**:
- Vuex模块放在src/store/modules/目录下
- 模块划分：user（用户）、app（应用）、permission（权限）、settings（设置）
- 使用命名空间（namespaced: true）

**示例**:
```javascript
const state = {
  token: getToken(),
  userInfo: {}
}

const mutations = {
  SET_TOKEN: (state, token) => {
    state.token = token
    setToken(token)
  },
  SET_USER_INFO: (state, userInfo) => {
    state.userInfo = userInfo
  }
}

const actions = {
  login({ commit }, userInfo) {
    // 登录逻辑
    commit('SET_TOKEN', token)
    commit('SET_USER_INFO', user)
  }
}

export default {
  namespaced: true,
  state,
  mutations,
  actions
}
```

### 5.2 状态操作

**操作规范**:
- 修改状态必须通过mutation
- 异步操作必须通过action
- 获取状态使用mapState或this.$store.state

**示例**:
```javascript
// 获取状态
this.$store.state.user.token

// 修改状态
this.$store.commit('user/SET_TOKEN', token)

// 异步操作
this.$store.dispatch('user/login', userInfo)
```

---

## 六、API接口规范

### 6.1 请求封装

**操作规范**:
- 请求封装放在src/utils/request.js
- 使用axios拦截器统一处理Token
- 统一处理响应和错误

**关键文件**:
- `ruoyi-ui/src/utils/request.js`

**需要用户确认的操作**:
- 修改拦截器逻辑
- 修改请求超时时间

### 6.2 API定义

**操作规范**:
- API定义放在src/api/目录下，按模块划分
- 使用统一的请求格式
- 导出函数命名清晰

**示例**:
```javascript
import request from '@/utils/request'

export function getUserList(params) {
  return request({
    url: '/system/user/list',
    method: 'get',
    params
  })
}

export function addUser(data) {
  return request({
    url: '/system/user',
    method: 'post',
    data
  })
}

export function updateUser(data) {
  return request({
    url: '/system/user',
    method: 'put',
    data
  })
}

export function deleteUser(userId) {
  return request({
    url: '/system/user/' + userId,
    method: 'delete'
  })
}
```

---

## 七、样式规范

### 7.1 样式文件

**操作规范**:
- 全局样式放在src/assets/styles/目录下
- 组件样式使用scoped属性
- 使用SCSS变量定义颜色和尺寸

**关键文件**:
- `ruoyi-ui/src/assets/styles/variables.scss`
- `ruoyi-ui/src/assets/styles/element-variables.scss`

### 7.2 样式优先级

**操作规范**:
- 使用element-ui的class进行样式覆盖
- 使用/deep/穿透组件样式隔离
- 避免使用!important

**示例**:
```scss
:deep(.el-input__inner) {
  border-radius: 4px;
}
```

---

## 八、依赖操作规范

### 8.1 安装依赖

**操作规范**:
- 使用npm或yarn安装依赖
- 安装前确认依赖版本兼容
- 安装后更新package.json

**需要用户确认的操作**:
- 安装新依赖
- 更新依赖版本

**禁止操作**:
- 禁止随意更新核心依赖（vue, element-ui）
- 禁止删除已有依赖

### 8.2 依赖版本

**核心依赖版本**:
| 依赖 | 版本 | 说明 |
|------|------|------|
| vue | 2.6.12 | Vue核心框架 |
| vue-router | 3.2.0 | 路由管理 |
| vuex | 3.4.0 | 状态管理 |
| element-ui | 2.15.6 | UI组件库 |
| axios | 0.21.0 | HTTP客户端 |

---

## 九、构建部署规范

### 9.1 开发环境

**启动命令**:
```bash
cd ruoyi-ui
npm install
npm run dev
```

**访问地址**: http://localhost:80

### 9.2 生产环境

**构建命令**:
```bash
cd ruoyi-ui
npm install
npm run build:prod
```

**构建产物**: dist/目录

---

## 十、常见问题处理

### 10.1 项目无法启动

**排查步骤**:
1. 检查Node.js版本（14+）
2. 重新安装依赖（rm -rf node_modules && npm install）
3. 检查端口是否被占用
4. 查看控制台错误信息

### 10.2 页面白屏

**排查步骤**:
1. 打开浏览器控制台查看错误
2. 检查路由配置是否正确
3. 检查权限配置是否正确
4. 检查API接口是否正常

### 10.3 接口请求失败

**排查步骤**:
1. 检查后端服务是否启动
2. 检查网关路由是否配置
3. 检查Token是否有效
4. 查看网络请求状态

### 10.4 样式不生效

**排查步骤**:
1. 检查CSS文件是否引入
2. 检查样式选择器是否正确
3. 检查样式优先级
4. 使用/deep/穿透组件样式隔离

---

## 十一、引用规范

| 文件 | 用途 |
|------|------|
| ../FRONTEND_STANDARDS.md | 前端开发规范 |
| ../FRONTEND_FRAMEWORK.md | 前端框架文档 |
| ../FRONTEND_LEARNING_GUIDE.md | 前端学习指南 |