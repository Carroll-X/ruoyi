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