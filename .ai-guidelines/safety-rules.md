# AI 安全边界规范

## 一、不可删除的文件和目录

### 1.1 核心配置文件

| 文件路径 | 说明 | 风险等级 |
|----------|------|----------|
| pom.xml | Maven依赖配置 | 高 |
| ruoyi-ui/package.json | npm依赖配置 | 高 |
| ruoyi-gateway/src/main/resources/application.yml | 网关配置 | 高 |
| ruoyi-gateway/src/main/resources/bootstrap.yml | Nacos配置 | 高 |
| ruoyi-auth/src/main/resources/application.yml | 认证服务配置 | 高 |
| ruoyi-auth/src/main/resources/bootstrap.yml | Nacos配置 | 高 |
| ruoyi-modules/ruoyi-system/src/main/resources/application.yml | 系统服务配置 | 高 |
| ruoyi-modules/ruoyi-system/src/main/resources/bootstrap.yml | Nacos配置 | 高 |
| sql/*.sql | 数据库脚本 | 高 |

### 1.2 源码目录

| 目录路径 | 说明 | 风险等级 |
|----------|------|----------|
| ruoyi-gateway/src/ | 网关服务源码 | 高 |
| ruoyi-auth/src/ | 认证服务源码 | 高 |
| ruoyi-modules/ruoyi-system/src/ | 系统服务源码 | 高 |
| ruoyi-api/ | API定义 | 高 |
| ruoyi-common/ | 公共模块 | 高 |
| ruoyi-ui/src/ | 前端源码 | 高 |

### 1.3 工具目录

| 目录路径 | 说明 | 风险等级 |
|----------|------|----------|
| tools/jdk-17.0.9.jdk/ | JDK环境 | 高 |
| tools/apache-maven-3.9.6/ | Maven环境 | 高 |
| tools/nacos/ | Nacos服务 | 高 |

---

## 二、不可修改的核心配置

### 2.1 数据库配置

| 配置项 | 文件路径 | 说明 |
|--------|----------|------|
| spring.datasource.url | application.yml | 数据库连接地址 |
| spring.datasource.username | application.yml | 数据库用户名 |
| spring.datasource.password | application.yml | 数据库密码（明文） |

### 2.2 Redis配置

| 配置项 | 文件路径 | 说明 |
|--------|----------|------|
| spring.redis.host | application.yml | Redis地址 |
| spring.redis.port | application.yml | Redis端口 |
| spring.redis.password | application.yml | Redis密码 |

### 2.3 Nacos配置

| 配置项 | 文件路径 | 说明 |
|--------|----------|------|
| spring.cloud.nacos.server-addr | bootstrap.yml | Nacos地址 |
| spring.cloud.nacos.config.namespace | bootstrap.yml | 配置命名空间 |
| spring.cloud.nacos.config.group | bootstrap.yml | 配置分组 |

### 2.4 认证配置

| 配置项 | 文件路径 | 说明 |
|--------|----------|------|
| jwt.secret | application.yml | JWT密钥 |
| jwt.expire | application.yml | Token有效期 |

### 2.5 服务端口

| 配置项 | 文件路径 | 说明 | 默认值 |
|--------|----------|------|--------|
| server.port | ruoyi-gateway/application.yml | 网关端口 | 8080 |
| server.port | ruoyi-auth/application.yml | 认证服务端口 | 9200 |
| server.port | ruoyi-system/application.yml | 系统服务端口 | 9201 |

---

## 三、需要用户确认的操作

### 3.1 配置修改

| 操作 | 说明 | 确认方式 |
|------|------|----------|
| 修改数据库连接 | 修改数据库地址、用户名、密码 | 必须用户确认 |
| 修改Redis配置 | 修改Redis地址、密码 | 必须用户确认 |
| 修改Nacos配置 | 修改Nacos地址、命名空间 | 必须用户确认 |
| 修改服务端口 | 修改任何服务端口 | 必须用户确认 |
| 修改JWT密钥 | 修改认证密钥 | 必须用户确认 |

### 3.2 代码修改

| 操作 | 说明 | 确认方式 |
|------|------|----------|
| 修改认证逻辑 | 修改登录、Token验证逻辑 | 必须用户确认 |
| 修改权限校验 | 修改角色、权限校验逻辑 | 必须用户确认 |
| 修改网关路由 | 修改路由规则 | 必须用户确认 |
| 修改过滤器 | 添加或修改全局过滤器 | 必须用户确认 |

### 3.3 数据库操作

| 操作 | 说明 | 确认方式 |
|------|------|----------|
| 创建新表 | 在数据库中创建新表 | 必须用户确认 |
| 修改表结构 | ALTER TABLE操作 | 必须用户确认 |
| 删除数据 | DELETE操作 | 必须用户确认 |
| 执行SQL脚本 | 执行任意SQL脚本 | 必须用户确认 |

### 3.4 依赖操作

| 操作 | 说明 | 确认方式 |
|------|------|----------|
| 安装新依赖 | npm install或mvn install新依赖 | 必须用户确认 |
| 更新依赖版本 | 更新现有依赖版本 | 必须用户确认 |
| 删除依赖 | 移除已有依赖 | 必须用户确认 |

### 3.5 文件操作

| 操作 | 说明 | 确认方式 |
|------|------|----------|
| 删除代码文件 | 删除任何源码文件 | 必须用户确认 |
| 删除目录 | 删除任何目录 | 必须用户确认 |
| 覆盖文件 | 完全覆盖现有文件 | 必须用户确认 |

---

## 四、环境变量保护

### 4.1 敏感环境变量

| 变量名 | 说明 | 保护措施 |
|--------|------|----------|
| DB_PASSWORD | 数据库密码 | 禁止明文显示，禁止修改 |
| REDIS_PASSWORD | Redis密码 | 禁止明文显示，禁止修改 |
| NACOS_PASSWORD | Nacos密码 | 禁止明文显示，禁止修改 |
| JWT_SECRET | JWT密钥 | 禁止明文显示，禁止修改 |
| SECURITY_KEY | 安全密钥 | 禁止明文显示，禁止修改 |

### 4.2 环境变量操作规范

**禁止操作**:
- 禁止打印敏感环境变量的值
- 禁止在日志中记录敏感环境变量
- 禁止在代码中硬编码敏感环境变量

**操作规范**:
- 使用配置文件管理环境变量
- 使用环境变量注入方式获取敏感值
- 使用加密方式存储敏感配置

---

## 五、数据库数据保护

### 5.1 禁止操作

| 操作 | 说明 |
|------|------|
| DELETE FROM sys_user | 删除用户表数据 |
| DELETE FROM sys_role | 删除角色表数据 |
| DELETE FROM sys_menu | 删除菜单表数据 |
| UPDATE sys_user SET password = 'xxx' | 修改用户密码 |
| TRUNCATE TABLE | 清空表数据 |
| DROP TABLE | 删除表 |

### 5.2 操作规范

**数据修改**:
- 修改数据前必须备份
- 修改数据必须通过系统界面操作
- 禁止直接执行SQL修改生产数据

**数据查询**:
- 查询数据使用只读账户
- 查询敏感数据时进行脱敏处理
- 禁止导出完整的用户数据

---

## 六、代码安全规范

### 6.1 SQL注入防护

**操作规范**:
- 使用MyBatis-Plus的Wrapper构建SQL
- 使用参数化查询（#{param}）
- 禁止使用字符串拼接SQL

**错误示例**:
```java
// ❌ 错误：SQL注入风险
String sql = "SELECT * FROM sys_user WHERE user_name = '" + userName + "'";

// ✅ 正确：参数化查询
QueryWrapper<SysUser> wrapper = new QueryWrapper<>();
wrapper.eq("user_name", userName);
```

### 6.2 XSS防护

**操作规范**:
- 前端输入使用v-model绑定
- 后端使用@Valid注解校验
- 使用HTML转义处理用户输入

### 6.3 敏感信息保护

**操作规范**:
- 密码使用BCrypt加密存储
- Token使用JWT加密传输
- 日志中禁止记录密码、Token等敏感信息

---

## 七、文件操作安全

### 7.1 文件写入

**操作规范**:
- 写入文件前确认目录存在
- 写入文件前备份原文件
- 写入文件后验证内容正确性

**禁止操作**:
- 禁止写入到系统目录
- 禁止覆盖系统配置文件
- 禁止写入恶意内容

### 7.2 文件读取

**操作规范**:
- 读取文件前确认文件存在
- 读取文件时处理异常情况
- 限制读取文件的大小

---

## 八、命令执行安全

### 8.1 禁止执行的命令

| 命令 | 说明 | 风险等级 |
|------|------|----------|
| rm -rf / | 删除系统根目录 | 极高 |
| format | 格式化磁盘 | 极高 |
| chmod -R 777 | 修改文件权限 | 高 |
| sudo rm | 以管理员权限删除 | 高 |
| git push --force | 强制推送代码 | 高 |

### 8.2 命令执行规范

**操作规范**:
- 执行命令前确认命令安全性
- 执行命令前备份相关数据
- 执行命令后验证结果

**禁止操作**:
- 禁止执行危险系统命令
- 禁止执行需要管理员权限的命令
- 禁止执行可能破坏系统的命令

---

## 九、网络安全

### 9.1 接口安全

**操作规范**:
- 所有接口必须进行认证
- 敏感接口必须进行权限校验
- 接口参数必须进行校验

### 9.2 请求限制

**操作规范**:
- 限制请求频率（防暴力破解）
- 限制请求大小（防DoS攻击）
- 使用HTTPS传输敏感数据

---

## 十、安全检查清单

### 10.1 操作前检查

| 序号 | 检查项 | 说明 |
|------|--------|------|
| 1 | 是否涉及敏感配置 | 数据库、Redis、Nacos配置 |
| 2 | 是否涉及认证逻辑 | 登录、Token、权限 |
| 3 | 是否涉及数据修改 | 数据库增删改操作 |
| 4 | 是否涉及文件删除 | 删除代码文件或目录 |
| 5 | 是否涉及依赖变更 | 安装、更新、删除依赖 |
| 6 | 是否涉及命令执行 | 执行系统命令 |

### 10.2 操作后检查

| 序号 | 检查项 | 说明 |
|------|--------|------|
| 1 | 服务是否正常运行 | 检查服务启动状态 |
| 2 | 接口是否正常响应 | 测试关键接口 |
| 3 | 数据是否完整 | 检查数据库数据 |
| 4 | 日志是否有错误 | 查看服务日志 |
| 5 | 是否需要重启服务 | 确认修改是否生效 |

---

## 十一、安全事件处理

### 11.1 事件类型

| 类型 | 说明 | 处理方式 |
|------|------|----------|
| 配置错误 | 修改配置导致服务异常 | 恢复备份配置 |
| 数据丢失 | 误删除数据 | 从备份恢复 |
| 服务宕机 | 修改代码导致服务崩溃 | 回滚代码 |
| 安全漏洞 | 发现安全漏洞 | 立即修复并通知用户 |

### 11.2 处理流程

```
发现安全事件
    ↓
停止当前操作
    ↓
评估影响范围
    ↓
执行恢复操作（恢复备份/回滚代码）
    ↓
验证恢复结果
    ↓
记录事件（AI_OPERATION_LOG.md）
    ↓
通知用户
```

---

## 十二、引用规范

| 文件 | 用途 |
|------|------|
| README.md | AI操作总纲 |
| backend-rules.md | 后端操作规范 |
| frontend-rules.md | 前端操作规范 |
| operation-log-rules.md | 操作日志规范 |