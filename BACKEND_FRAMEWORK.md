# RuoYi Cloud 后端框架文档

## 一、技术栈

| 分类 | 技术 | 版本 | 说明 |
|------|------|------|------|
| 语言 | Java | 17 | 后端开发语言 |
| 构建工具 | Maven | 3.9+ | 项目依赖管理 |
| 核心框架 | Spring Boot | 3.2.x | 应用框架 |
| 微服务框架 | Spring Cloud | 2023.x | 微服务治理 |
| 服务注册 | Nacos | 3.0.2 | 服务注册与配置中心 |
| 网关 | Spring Cloud Gateway | 4.1.x | API网关 |
| 认证 | JWT | - | 令牌认证 |
| 数据库 | MySQL | 8.0+ | 关系型数据库 |
| 缓存 | Redis | 6.0+ | 缓存服务 |
| ORM | MyBatis-Plus | 3.5.x | 数据访问框架 |
| HTTP客户端 | OpenFeign | 4.1.x | 服务间调用 |

---

## 二、项目结构

```
ruoyi/
├── ruoyi-gateway/           # API网关服务
├── ruoyi-auth/              # 认证服务
├── ruoyi-modules/           # 业务模块
│   ├── ruoyi-system/        # 系统管理服务
│   ├── ruoyi-gen/           # 代码生成服务
│   ├── ruoyi-job/           # 定时任务服务
│   └── ruoyi-file/          # 文件管理服务
├── ruoyi-api/               # API接口定义
│   └── ruoyi-api-system/    # 系统服务API
├── ruoyi-common/            # 公共模块
│   ├── ruoyi-common-core/   # 核心工具类
│   ├── ruoyi-common-redis/  # Redis工具
│   ├── ruoyi-common-security/ # 安全模块
│   ├── ruoyi-common-log/    # 日志模块
│   └── ruoyi-common-swagger/ # Swagger文档
└── ruoyi-visual/            # 可视化模块
    └── ruoyi-monitor/       # 监控服务
```

---

## 三、服务清单

| 服务名称 | 端口 | 职责 | 关键文件 |
|----------|------|------|----------|
| **ruoyi-gateway** | 8080 | API网关、路由转发、鉴权 | [RoutesConfig.java](file:///Users/zhouyuxi/RouYi/ruoyi-gateway/src/main/java/com/ruoyi/gateway/config/RoutesConfig.java) |
| **ruoyi-auth** | 9200 | 用户认证、Token生成 | [TokenController.java](file:///Users/zhouyuxi/RouYi/ruoyi-auth/src/main/java/com/ruoyi/auth/controller/TokenController.java) |
| **ruoyi-system** | 9201 | 用户管理、角色权限、系统配置 | [SysUserController.java](file:///Users/zhouyuxi/RouYi/ruoyi-modules/ruoyi-system/src/main/java/com/ruoyi/system/controller/SysUserController.java) |
| **ruoyi-gen** | 9202 | 代码生成器 | - |
| **ruoyi-job** | 9203 | 定时任务调度 | - |
| **ruoyi-file** | 9300 | 文件上传/下载 | - |

---

## 四、核心模块说明

### 4.1 网关服务 (ruoyi-gateway)

**职责**:
- 请求路由转发
- 统一鉴权
- 限流熔断
- 验证码处理

**关键配置**:
- [RoutesConfig.java](file:///Users/zhouyuxi/RouYi/ruoyi-gateway/src/main/java/com/ruoyi/gateway/config/RoutesConfig.java): 路由规则定义
- [ValidateCodeFilter.java](file:///Users/zhouyuxi/RouYi/ruoyi-gateway/src/main/java/com/ruoyi/gateway/filter/ValidateCodeFilter.java): 验证码过滤器

**路由规则**:

| 路径前缀 | 目标服务 | 说明 |
|----------|----------|------|
| `/auth/**` | ruoyi-auth:9200 | 认证接口 |
| `/system/**` | ruoyi-system:9201 | 系统管理接口 |
| `/gen/**` | ruoyi-gen:9202 | 代码生成接口 |
| `/schedule/**` | ruoyi-job:9203 | 定时任务接口 |
| `/file/**` | ruoyi-file:9300 | 文件管理接口 |

---

### 4.2 认证服务 (ruoyi-auth)

**职责**:
- 用户登录认证
- JWT Token生成与验证
- 密码校验

**核心类**:

| 类名 | 说明 |
|------|------|
| [TokenController.java](file:///Users/zhouyuxi/RouYi/ruoyi-auth/src/main/java/com/ruoyi/auth/controller/TokenController.java) | 认证接口控制器 |
| [SysLoginService.java](file:///Users/zhouyuxi/RouYi/ruoyi-auth/src/main/java/com/ruoyi/auth/service/SysLoginService.java) | 登录业务逻辑 |
| [TokenService.java](file:///Users/zhouyuxi/RouYi/ruoyi-common/ruoyi-common-security/src/main/java/com/ruoyi/common/security/service/TokenService.java) | Token管理服务 |

**登录流程**:
1. 前端发送用户名密码到 `/auth/login`
2. 网关路由到认证服务
3. 认证服务通过Feign调用系统服务查询用户信息
4. 验证密码（BCrypt）
5. 生成JWT Token返回

---

### 4.3 系统服务 (ruoyi-system)

**职责**:
- 用户管理
- 角色管理
- 权限管理
- 菜单管理
- 部门管理
- 字典管理

**核心模块**:

| 模块 | 控制器 | 说明 |
|------|--------|------|
| 用户 | SysUserController | 用户增删改查 |
| 角色 | SysRoleController | 角色管理 |
| 菜单 | SysMenuController | 菜单管理 |
| 部门 | SysDeptController | 部门管理 |
| 字典 | SysDictTypeController | 字典类型管理 |

**分层架构**:

```
Controller层 → Service层 → Mapper层 → 数据库
  (控制层)    (业务层)    (数据访问层)
```

---

### 4.4 Feign客户端 (ruoyi-api)

**服务间调用方式**:

| 客户端 | 目标服务 | 方法 |
|--------|----------|------|
| [RemoteUserService](file:///Users/zhouyuxi/RouYi/ruoyi-api/ruoyi-api-system/src/main/java/com/ruoyi/system/api/RemoteUserService.java) | ruoyi-system | getUserInfo, registerUserInfo, recordUserLogin |
| [RemoteFileService](file:///Users/zhouyuxi/RouYi/ruoyi-api/ruoyi-api-system/src/main/java/com/ruoyi/system/api/RemoteFileService.java) | ruoyi-file | upload, delete |
| [RemoteLogService](file:///Users/zhouyuxi/RouYi/ruoyi-api/ruoyi-api-system/src/main/java/com/ruoyi/system/api/RemoteLogService.java) | ruoyi-system | saveLog, saveLogininfor |

---

## 五、认证授权机制

### 5.1 JWT Token

**Token结构**:
```
eyJhbGciOiJIUzUxMiJ9.eyJ1c2VyX2lkIjoxLCJ1c2VyX2tleSI6ImQzMDNmOWIzLWViYjQtNDA5Yi1iYWIzLWMzMjg2ODU3YTlhZCIsInVzZXJuYW1lIjoiYWRtaW4ifQ.YIEKPjCmo0fxOiSsP83KwSHj-iCMSBNxYzdpyuu5ll4r5Zu7DaRVy4E5PvEgEX2UUSloiMyyaVGfuhY6CSYRHw
```

**Token内容**:
- Header: 算法类型 (HS512)
- Payload: 用户ID、用户标识、用户名
- Signature: 签名

**Token验证流程**:
1. 请求携带 `Authorization: Bearer {token}`
2. 网关过滤器解析Token
3. 验证Token有效性和过期时间
4. 提取用户信息放入请求头

---

### 5.2 密码加密

**加密方式**: BCrypt

**加密强度**: 10轮

**验证方法**: [SecurityUtils.matchesPassword()](file:///Users/zhouyuxi/RouYi/ruoyi-common/ruoyi-common-security/src/main/java/com/ruoyi/common/security/utils/SecurityUtils.java#L123)

---

## 六、数据库设计

### 6.1 核心表结构

| 表名 | 说明 | 关键字段 |
|------|------|----------|
| sys_user | 用户表 | user_id, username, password, status |
| sys_role | 角色表 | role_id, role_name, role_key |
| sys_menu | 菜单表 | menu_id, menu_name, path, component |
| sys_user_role | 用户角色关联表 | user_id, role_id |
| sys_role_menu | 角色菜单关联表 | role_id, menu_id |
| sys_dept | 部门表 | dept_id, dept_name, parent_id |
| sys_dict_type | 字典类型表 | dict_id, dict_name, dict_type |
| sys_dict_data | 字典数据表 | dict_code, dict_sort, dict_label |

---

### 6.2 用户表结构

| 字段名 | 类型 | 说明 |
|--------|------|------|
| user_id | bigint | 用户ID（主键） |
| username | varchar(30) | 用户名 |
| password | varchar(100) | 密码（BCrypt加密） |
| nick_name | varchar(30) | 昵称 |
| email | varchar(50) | 邮箱 |
| phonenumber | varchar(11) | 手机号 |
| status | char(1) | 状态（0正常，1停用） |
| del_flag | char(1) | 删除标志 |

---

## 七、启动顺序

```
1. Nacos Server (8848)
2. MySQL (3306)
3. Redis (6379)
4. ruoyi-gateway (8080)
5. ruoyi-auth (9200)
6. ruoyi-system (9201)
7. ruoyi-gen (9202)
8. ruoyi-job (9203)
9. ruoyi-file (9300)
```

---

## 八、配置管理

### 8.1 Nacos配置

**配置命名规则**: `{服务名}-{环境}.yml`

**示例**:
- `ruoyi-gateway-dev.yml`
- `ruoyi-auth-dev.yml`
- `ruoyi-system-dev.yml`

### 8.2 本地配置

**文件路径**: `src/main/resources/bootstrap.yml`

**配置优先级**: Nacos配置 > 本地配置

---

## 九、日志管理

### 9.1 日志框架

- Logback

### 9.2 日志级别

| 级别 | 说明 |
|------|------|
| DEBUG | 调试信息 |
| INFO | 普通信息 |
| WARN | 警告信息 |
| ERROR | 错误信息 |

### 9.3 日志输出

**控制台输出**: 彩色日志
**文件输出**: `logs/` 目录下按日期滚动

---

## 十、API规范

### 10.1 响应格式

```json
{
  "code": 200,
  "msg": "操作成功",
  "data": {}
}
```

### 10.2 错误码

| 错误码 | 说明 |
|--------|------|
| 200 | 成功 |
| 401 | 未授权 |
| 500 | 服务器错误 |
| 601 | 参数错误 |

### 10.3 分页格式

```json
{
  "code": 200,
  "msg": "操作成功",
  "rows": [],
  "total": 100
}
```

---

## 十一、扩展开发

### 11.1 添加新服务

1. 在 `ruoyi-modules/` 下创建新模块
2. 添加依赖和配置
3. 在Nacos注册服务
4. 在网关添加路由

### 11.2 添加新接口

1. 创建Controller类
2. 创建Service接口和实现类
3. 创建Mapper接口和XML
4. 创建Entity实体类
5. 添加菜单权限

---

## 十二、常用命令

### 12.1 编译项目

```bash
mvn clean install -DskipTests
```

### 12.2 启动服务

```bash
# 启动网关
cd ruoyi-gateway && mvn spring-boot:run

# 启动认证服务
cd ruoyi-auth && mvn spring-boot:run

# 启动系统服务
cd ruoyi-modules/ruoyi-system && mvn spring-boot:run
```

### 12.3 打包项目

```bash
mvn clean package -DskipTests
```

### 12.4 运行打包后的jar

```bash
java -jar ruoyi-gateway.jar
```