# RuoYi UI 前端开发规范

## 一、命名规范

### 1.1 文件命名

**规则**: 小写，下划线或中划线分隔

| 文件类型 | 命名方式 | 示例 |
|----------|----------|------|
| 组件 | 大驼峰 | LoginForm.vue |
| 页面 | 小写下划线 | user_list.vue |
| JS文件 | 小写下划线 | user.js |
| SCSS文件 | 小写下划线 | common.scss |

### 1.2 组件命名

**规则**: 大驼峰命名法（PascalCase）

```vue
<!-- ✅ 正确 -->
<template>
  <LoginForm></LoginForm>
</template>

<script>
import LoginForm from '@/components/LoginForm.vue'
export default {
  components: { LoginForm }
}
</script>
```

### 1.3 变量命名

**规则**: 小驼峰命名法（camelCase）

```javascript
// ✅ 正确
let userName = 'admin'
let userList = []
let isLoading = false

// ❌ 错误
let user_name = 'admin'
let UserName = 'admin'
```

### 1.4 常量命名

**规则**: 全部大写，下划线分隔

```javascript
const MAX_SIZE = 100
const API_BASE_URL = '/api'
```

### 1.5 方法命名

**规则**: 小驼峰命名法（camelCase），动词开头

| 操作 | 前缀 | 示例 |
|------|------|------|
| 查询 | get/fetch | getUserList() |
| 新增 | add/create | addUser() |
| 修改 | update/edit | updateUser() |
| 删除 | delete/remove | deleteUser() |
| 提交 | submit | submitForm() |
| 重置 | reset | resetForm() |
| 加载 | load | loadData() |

---

## 二、代码规范

### 2.1 Vue组件结构

**顺序**:
1. template（HTML结构）
2. script（JavaScript逻辑）
3. style（样式）

```vue
<template>
  <!-- HTML结构 -->
</template>

<script>
export default {
  name: 'ComponentName',
  components: {},
  props: {},
  data() {},
  computed: {},
  watch: {},
  created() {},
  mounted() {},
  methods: {}
}
</script>

<style scoped>
/* 样式 */
</style>
```

### 2.2 注释规范

**组件注释**:
```vue
<script>
/**
 * 用户登录表单组件
 * 
 * @props {Object} formData - 表单数据
 * @emit {Event} submit - 表单提交事件
 */
export default {
  name: 'LoginForm'
}
</script>
```

**方法注释**:
```javascript
/**
 * 获取用户列表
 * 
 * @param {Object} params - 查询参数
 * @returns {Promise} 请求Promise
 */
getUserList(params) {
  return request({
    url: '/system/user/list',
    method: 'get',
    params
  })
}
```

**行内注释**:
```javascript
// 查询用户信息
const user = await getUserInfo(id)

// 处理用户状态
if (user.status === '0') {
  user.statusText = '正常'
}
```

### 2.3 代码格式化

**缩进**: 2个空格

**换行**:
- 条件语句、循环语句换行
- 函数参数过多时换行
- 对象属性过多时换行

```javascript
// ✅ 正确
if (user.status === '0' && 
    user.role === 'admin') {
  // 逻辑
}

// ❌ 错误
if (user.status === '0' && user.role === 'admin') {
  // 逻辑
}
```

---

## 三、Vue组件规范

### 3.1 组件定义

```vue
<template>
  <div class="user-list">
    <el-table :data="tableData">
      <el-table-column prop="userName" label="用户名" />
      <el-table-column prop="nickName" label="昵称" />
    </el-table>
  </div>
</template>

<script>
export default {
  name: 'UserList',
  props: {
    tableData: {
      type: Array,
      default: () => []
    }
  },
  data() {
    return {}
  },
  methods: {}
}
</script>

<style scoped>
.user-list {
  padding: 20px;
}
</style>
```

### 3.2 Props定义

```javascript
props: {
  // 基础类型
  userId: {
    type: Number,
    required: true
  },
  
  // 带默认值
  pageSize: {
    type: Number,
    default: 10
  },
  
  // 数组类型
  userIds: {
    type: Array,
    default: () => []
  },
  
  // 对象类型
  userInfo: {
    type: Object,
    default: () => ({})
  }
}
```

### 3.3 事件触发

```javascript
// 触发事件
this.$emit('update', user)

// 监听事件
<template>
  <UserList @update="handleUpdate" />
</template>

<script>
export default {
  methods: {
    handleUpdate(user) {
      console.log(user)
    }
  }
}
</script>
```

### 3.4 生命周期

```javascript
export default {
  // 创建完成（数据已绑定，DOM未渲染）
  created() {
    this.loadData()
  },
  
  // 挂载完成（DOM已渲染）
  mounted() {
    this.initComponent()
  },
  
  // 更新前
  beforeUpdate() {},
  
  // 更新完成
  updated() {},
  
  // 销毁前
  beforeDestroy() {
    // 清理定时器、事件监听等
    clearInterval(this.timer)
  },
  
  // 销毁完成
  destroyed() {}
}
```

---

## 四、路由规范

### 4.1 路由定义

```javascript
import Vue from 'vue'
import Router from 'vue-router'

Vue.use(Router)

const routes = [
  {
    path: '/login',
    name: 'Login',
    component: () => import('@/views/login.vue'),
    meta: { title: '登录' }
  },
  {
    path: '/system/user',
    name: 'User',
    component: () => import('@/views/system/user/index.vue'),
    meta: { title: '用户管理', icon: 'user' }
  }
]

const router = new Router({
  routes
})

export default router
```

### 4.2 路由元信息

```javascript
{
  path: '/system/user',
  component: () => import('@/views/system/user/index.vue'),
  meta: {
    title: '用户管理',       // 页面标题
    icon: 'user',           // 菜单图标
    roles: ['admin'],       // 角色权限
    perms: ['system:user:list'], // 权限标识
    hidden: false           // 是否隐藏
  }
}
```

### 4.3 路由导航守卫

```javascript
router.beforeEach((to, from, next) => {
  // 检查是否有Token
  const token = getToken()
  
  if (!token && to.path !== '/login') {
    // 未登录，跳转登录页
    next('/login')
  } else if (token && to.path === '/login') {
    // 已登录，跳转首页
    next('/index')
  } else {
    // 正常访问
    next()
  }
})
```

---

## 五、状态管理规范

### 5.1 Store模块定义

```javascript
const user = {
  state: {
    token: '',
    userInfo: {},
    roles: []
  },
  
  mutations: {
    SET_TOKEN(state, token) {
      state.token = token
    },
    
    SET_USER_INFO(state, userInfo) {
      state.userInfo = userInfo
    }
  },
  
  actions: {
    // 登录
    Login({ commit }, userInfo) {
      return new Promise((resolve, reject) => {
        login(userInfo).then(res => {
          commit('SET_TOKEN', res.data.token)
          resolve()
        }).catch(error => {
          reject(error)
        })
      })
    }
  },
  
  getters: {
    token: state => state.token,
    userInfo: state => state.userInfo
  }
}

export default user
```

### 5.2 Store使用

```javascript
// 获取状态
this.$store.state.user.token

// 通过getter获取
this.$store.getters.token

// 提交mutation
this.$store.commit('SET_TOKEN', token)

// 触发action
this.$store.dispatch('Login', userInfo)
```

---

## 六、API规范

### 6.1 接口定义

```javascript
import request from '@/utils/request'

// 查询用户列表
export function getUserList(params) {
  return request({
    url: '/system/user/list',
    method: 'get',
    params
  })
}

// 获取用户信息
export function getUserInfo(userId) {
  return request({
    url: `/system/user/${userId}`,
    method: 'get'
  })
}

// 新增用户
export function addUser(data) {
  return request({
    url: '/system/user',
    method: 'post',
    data
  })
}

// 修改用户
export function updateUser(data) {
  return request({
    url: '/system/user',
    method: 'put',
    data
  })
}

// 删除用户
export function deleteUser(userId) {
  return request({
    url: `/system/user/${userId}`,
    method: 'delete'
  })
}
```

### 6.2 请求配置

**不需要Token的请求**:
```javascript
export function login(data) {
  return request({
    url: '/auth/login',
    method: 'post',
    data,
    headers: {
      isToken: false
    }
  })
}
```

**文件上传**:
```javascript
export function uploadFile(file) {
  return request({
    url: '/file/upload',
    method: 'post',
    data: { file },
    headers: {
      'Content-Type': 'multipart/form-data'
    }
  })
}
```

---

## 七、样式规范

### 7.1 样式文件结构

```
assets/styles/
├── index.scss         # 主样式入口
├── variables.scss     # 变量定义
├── mixin.scss         # 混合宏
├── ruoyi.scss         # 系统样式
└── sidebar.scss       # 侧边栏样式
```

### 7.2 变量使用

```scss
// variables.scss
$primary-color: #409EFF;
$success-color: #67C23A;
$warning-color: #E6A23C;
$danger-color: #F56C6C;
$font-size-base: 14px;
$border-radius: 4px;
```

### 7.3 组件样式

```vue
<style scoped>
.user-form {
  padding: 20px;
  
  .form-item {
    margin-bottom: 16px;
  }
  
  .submit-btn {
    margin-top: 20px;
  }
}
</style>
```

### 7.4 Element UI样式覆盖

```scss
// 使用/deep/穿透scoped样式
.user-table {
  /deep/ .el-table__header {
    background-color: #f5f7fa;
  }
  
  /deep/ .el-table__row:hover {
    background-color: #ecf5ff;
  }
}
```

---

## 八、表单规范

### 8.1 表单绑定

```vue
<template>
  <el-form :model="form" :rules="rules" ref="form">
    <el-form-item label="用户名" prop="userName">
      <el-input v-model="form.userName" />
    </el-form-item>
    
    <el-form-item label="密码" prop="password">
      <el-input v-model="form.password" type="password" />
    </el-form-item>
    
    <el-form-item>
      <el-button type="primary" @click="submitForm">提交</el-button>
    </el-form-item>
  </el-form>
</template>

<script>
export default {
  data() {
    return {
      form: {
        userName: '',
        password: ''
      },
      rules: {
        userName: [
          { required: true, message: '请输入用户名', trigger: 'blur' }
        ],
        password: [
          { required: true, message: '请输入密码', trigger: 'blur' },
          { min: 6, max: 20, message: '密码长度在6-20个字符', trigger: 'blur' }
        ]
      }
    }
  },
  methods: {
    submitForm() {
      this.$refs.form.validate(valid => {
        if (valid) {
          // 表单验证通过
        }
      })
    }
  }
}
</script>
```

### 8.2 表单验证

| 规则 | 说明 | 示例 |
|------|------|------|
| required | 必填 | `{ required: true }` |
| min/max | 最小/最大值 | `{ min: 6, max: 20 }` |
| len | 固定长度 | `{ len: 11 }` |
| pattern | 正则验证 | `{ pattern: /^1[3-9]\d{9}$/ }` |
| validator | 自定义验证 | `{ validator: validateName }` |

---

## 九、表格规范

### 9.1 基础表格

```vue
<template>
  <el-table :data="tableData" v-loading="loading">
    <el-table-column prop="userName" label="用户名" />
    <el-table-column prop="nickName" label="昵称" />
    <el-table-column prop="status" label="状态">
      <template slot-scope="scope">
        <el-tag :type="scope.row.status === '0' ? 'success' : 'danger'">
          {{ scope.row.status === '0' ? '正常' : '停用' }}
        </el-tag>
      </template>
    </el-table-column>
    <el-table-column label="操作">
      <template slot-scope="scope">
        <el-button size="mini" @click="edit(scope.row)">编辑</el-button>
        <el-button size="mini" type="danger" @click="del(scope.row)">删除</el-button>
      </template>
    </el-table-column>
  </el-table>
  
  <!-- 分页 -->
  <el-pagination
    :total="total"
    :page-size="pageSize"
    :current-page="pageNum"
    @size-change="handleSizeChange"
    @current-change="handleCurrentChange"
  />
</template>
```

---

## 十、弹窗规范

### 10.1 基础弹窗

```vue
<template>
  <el-dialog
    :title="title"
    :visible.sync="dialogVisible"
    width="500px"
    @close="handleClose"
  >
    <el-form :model="form">
      <!-- 表单内容 -->
    </el-form>
    
    <div slot="footer" class="dialog-footer">
      <el-button @click="dialogVisible = false">取消</el-button>
      <el-button type="primary" @click="submit">确定</el-button>
    </div>
  </el-dialog>
</template>

<script>
export default {
  data() {
    return {
      dialogVisible: false,
      title: '新增',
      form: {}
    }
  },
  methods: {
    open(type, data) {
      this.dialogVisible = true
      this.title = type === 'add' ? '新增' : '编辑'
      
      if (type === 'edit') {
        this.form = { ...data }
      } else {
        this.form = {}
      }
    },
    
    handleClose() {
      // 清理表单
      this.form = {}
    }
  }
}
</script>
```

---

## 十一、错误处理

### 11.1 请求错误

```javascript
// request.js 响应拦截器
service.interceptors.response.use(res => {
  const code = res.data.code || 200
  
  if (code === 401) {
    // 未授权，跳转登录页
    this.$store.dispatch('LogOut').then(() => {
      location.href = '/index'
    })
  } else if (code === 500) {
    // 服务器错误
    this.$message.error(res.data.msg || '系统错误')
  }
  
  return res.data
}, error => {
  console.error('请求错误:', error)
  this.$message.error('请求失败，请稍后重试')
  return Promise.reject(error)
})
```

### 11.2 业务错误

```javascript
try {
  const res = await addUser(form)
  
  if (res.code === 200) {
    this.$message.success('操作成功')
    this.dialogVisible = false
    this.loadData()
  } else {
    this.$message.error(res.msg)
  }
} catch (error) {
  console.error('操作失败:', error)
}
```

---

## 十二、性能优化

### 12.1 路由懒加载

```javascript
// ✅ 正确（懒加载）
const User = () => import('@/views/system/user/index.vue')

// ❌ 错误（同步加载）
import User from '@/views/system/user/index.vue'
```

### 12.2 组件懒加载

```javascript
export default {
  components: {
    // 按需加载
    UserForm: () => import('@/components/UserForm.vue')
  }
}
```

### 12.3 计算属性缓存

```javascript
export default {
  data() {
    return {
      userList: []
    }
  },
  computed: {
    // 计算属性会缓存结果
    activeUserList() {
      return this.userList.filter(user => user.status === '0')
    }
  }
}
```

### 12.4 v-for优化

```vue
<!-- ✅ 正确（使用key） -->
<el-table-column v-for="column in columns" :key="column.prop">
  {{ column.label }}
</el-table-column>

<!-- ❌ 错误（未使用key） -->
<el-table-column v-for="column in columns">
  {{ column.label }}
</el-table-column>
```

---

## 十三、代码审查要点

| 检查项 | 说明 |
|--------|------|
| 命名规范 | 变量名、方法名、组件名是否符合规范 |
| 代码格式化 | 缩进、换行是否统一 |
| 注释完整 | 组件、方法是否有适当注释 |
| 错误处理 | 是否有统一的错误处理 |
| 性能优化 | 是否使用懒加载、计算属性等 |
| 组件复用 | 是否有重复代码需要抽取为组件 |
| 状态管理 | 是否正确使用Vuex |
| 安全隐患 | 是否有XSS、CSRF等安全问题 |

---

## 十四、开发流程

1. **需求分析**：理解业务需求
2. **页面设计**：设计页面结构和交互
3. **组件拆分**：将页面拆分为多个组件
4. **接口对接**：定义API接口并对接后端
5. **代码实现**：编写页面和组件代码
6. **功能测试**：测试页面功能和交互
7. **代码审查**：提交代码审查
8. **部署上线**：部署到测试/生产环境