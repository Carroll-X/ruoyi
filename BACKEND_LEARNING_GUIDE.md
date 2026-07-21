# RuoYi Cloud 后端学习指南

## 一、学习路线

### 阶段一：基础环境搭建（1-2天）

**学习目标**: 搭建开发环境，成功运行项目

**学习内容**:

| 序号 | 内容 | 学习方式 |
|------|------|----------|
| 1 | JDK 17 安装与配置 | 官网下载，配置环境变量 |
| 2 | Maven 3.9+ 安装与配置 | 官网下载，配置settings.xml |
| 3 | MySQL 8.0 安装与配置 | 安装数据库，创建用户和数据库 |
| 4 | Redis 6.0+ 安装与配置 | 安装Redis服务 |
| 5 | Nacos 3.0.2 安装与配置 | 启动Nacos服务，访问控制台 |
| 6 | IDEA 开发工具配置 | 配置Maven、JDK、代码风格 |

**实践任务**:
1. 安装所有依赖服务
2. 导入项目到IDEA
3. 创建数据库并导入SQL脚本
4. 启动Nacos服务

**检查点**:
- Nacos控制台可访问（http://localhost:8848/nacos）
- MySQL数据库连接正常
- Redis可连接

---

### 阶段二：项目结构与核心概念（2-3天）

**学习目标**: 理解项目结构和核心概念

**学习内容**:

| 序号 | 内容 | 学习方式 |
|------|------|----------|
| 1 | Maven多模块项目结构 | 查看pom.xml，理解模块依赖关系 |
| 2 | Spring Boot 基础 | 理解@SpringBootApplication、@Controller等注解 |
| 3 | Spring Cloud 基础 | 理解服务注册与发现、配置中心 |
| 4 | Nacos 配置管理 | 理解配置命名规则和配置优先级 |
| 5 | 微服务架构概念 | 理解网关、认证、业务服务的职责 |

**实践任务**:
1. 查看项目模块结构
2. 理解每个服务的pom.xml依赖
3. 查看Nacos中的配置
4. 理解服务间的调用关系

**检查点**:
- 能说出每个服务的职责
- 能解释配置优先级
- 理解服务注册与发现机制

---

### 阶段三：网关服务深入（2-3天）

**学习目标**: 深入理解网关服务

**学习内容**:

| 序号 | 内容 | 学习方式 |
|------|------|----------|
| 1 | Spring Cloud Gateway 基础 | 理解路由、断言、过滤器 |
| 2 | 路由配置 | 学习RoutesConfig.java的配置方式 |
| 3 | 验证码过滤器 | 学习ValidateCodeFilter的实现 |
| 4 | 安全配置 | 学习security.captcha配置 |

**实践任务**:
1. 修改路由配置，添加新路由
2. 测试验证码功能的启用和禁用
3. 理解网关如何转发请求

**关键文件**:
- [RoutesConfig.java](file:///Users/zhouyuxi/RouYi/ruoyi-gateway/src/main/java/com/ruoyi/gateway/config/RoutesConfig.java)
- [ValidateCodeFilter.java](file:///Users/zhouyuxi/RouYi/ruoyi-gateway/src/main/java/com/ruoyi/gateway/filter/ValidateCodeFilter.java)

---

### 阶段四：认证服务深入（3-4天）

**学习目标**: 深入理解认证服务

**学习内容**:

| 序号 | 内容 | 学习方式 |
|------|------|----------|
| 1 | JWT Token 原理 | 理解Token结构和生成过程 |
| 2 | 登录流程 | 学习SysLoginService.login()方法 |
| 3 | 密码加密 | 学习BCrypt加密原理 |
| 4 | Feign调用 | 学习RemoteUserService的使用 |

**实践任务**:
1. 追踪登录请求的完整流程
2. 理解Token的生成和验证
3. 修改密码验证逻辑

**关键文件**:
- [TokenController.java](file:///Users/zhouyuxi/RouYi/ruoyi-auth/src/main/java/com/ruoyi/auth/controller/TokenController.java)
- [SysLoginService.java](file:///Users/zhouyuxi/RouYi/ruoyi-auth/src/main/java/com/ruoyi/auth/service/SysLoginService.java)
- [TokenService.java](file:///Users/zhouyuxi/RouYi/ruoyi-common/ruoyi-common-security/src/main/java/com/ruoyi/common/security/service/TokenService.java)

---

### 阶段五：系统服务深入（3-5天）

**学习目标**: 深入理解系统服务的分层架构

**学习内容**:

| 序号 | 内容 | 学习方式 |
|------|------|----------|
| 1 | Controller层 | 学习SysUserController的实现 |
| 2 | Service层 | 学习ISysUserService和SysUserServiceImpl |
| 3 | Mapper层 | 学习SysUserMapper和XML |
| 4 | Entity层 | 学习SysUser实体类 |
| 5 | 分页查询 | 学习TableDataInfo和分页插件 |

**实践任务**:
1. 实现一个新的查询接口
2. 添加新的业务逻辑
3. 理解事务管理

**关键文件**:
- [SysUserController.java](file:///Users/zhouyuxi/RouYi/ruoyi-modules/ruoyi-system/src/main/java/com/ruoyi/system/controller/SysUserController.java)
- [ISysUserService.java](file:///Users/zhouyuxi/RouYi/ruoyi-modules/ruoyi-system/src/main/java/com/ruoyi/system/service/ISysUserService.java)
- [SysUserServiceImpl.java](file:///Users/zhouyuxi/RouYi/ruoyi-modules/ruoyi-system/src/main/java/com/ruoyi/system/service/impl/SysUserServiceImpl.java)
- [SysUserMapper.java](file:///Users/zhouyuxi/RouYi/ruoyi-modules/ruoyi-system/src/main/java/com/ruoyi/system/mapper/SysUserMapper.java)

---

### 阶段六：Feign客户端学习（2-3天）

**学习目标**: 理解服务间调用

**学习内容**:

| 序号 | 内容 | 学习方式 |
|------|------|----------|
| 1 | Feign基础 | 理解@FeignClient注解 |
| 2 | RemoteUserService | 学习用户服务客户端 |
| 3 | RemoteFileService | 学习文件服务客户端 |
| 4 | Fallback机制 | 学习熔断降级 |

**实践任务**:
1. 创建一个新的Feign客户端
2. 实现Fallback逻辑
3. 测试服务间调用

**关键文件**:
- [RemoteUserService.java](file:///Users/zhouyuxi/RouYi/ruoyi-api/ruoyi-api-system/src/main/java/com/ruoyi/system/api/RemoteUserService.java)
- [RemoteFileService.java](file:///Users/zhouyuxi/RouYi/ruoyi-api/ruoyi-api-system/src/main/java/com/ruoyi/system/api/RemoteFileService.java)

---

### 阶段七：代码生成器使用（1-2天）

**学习目标**: 使用代码生成器快速开发

**学习内容**:

| 序号 | 内容 | 学习方式 |
|------|------|----------|
| 1 | 代码生成器原理 | 理解生成流程 |
| 2 | 配置代码生成 | 配置数据库表和生成选项 |
| 3 | 生成代码结构 | 理解生成的代码结构 |
| 4 | 扩展生成代码 | 修改和扩展生成的代码 |

**实践任务**:
1. 创建新的数据库表
2. 使用代码生成器生成代码
3. 运行生成的代码

---

### 阶段八：扩展开发实战（5-7天）

**学习目标**: 独立开发新功能

**学习内容**:

| 序号 | 内容 | 学习方式 |
|------|------|----------|
| 1 | 添加新模块 | 创建新的业务模块 |
| 2 | 添加新接口 | 实现完整的CRUD接口 |
| 3 | 添加菜单权限 | 配置菜单和权限 |
| 4 | 前端对接 | 与前端页面对接 |

**实践任务**:
1. 创建一个完整的业务模块（如订单管理）
2. 实现CRUD接口
3. 配置权限和菜单
4. 完成前端页面

---

## 二、核心知识点

### 2.1 Spring Boot 注解

| 注解 | 作用 | 示例 |
|------|------|------|
| @SpringBootApplication | 启动类注解 | @SpringBootApplication |
| @RestController | REST控制器 | @RestController |
| @RequestMapping | 请求映射 | @RequestMapping("/user") |
| @GetMapping | GET请求 | @GetMapping("/list") |
| @PostMapping | POST请求 | @PostMapping |
| @PutMapping | PUT请求 | @PutMapping |
| @DeleteMapping | DELETE请求 | @DeleteMapping("/{id}") |
| @PathVariable | 路径参数 | @PathVariable Long id |
| @RequestBody | 请求体 | @RequestBody User user |
| @Autowired | 依赖注入 | @Autowired UserService userService |
| @Service | 服务层 | @Service |
| @Component | 组件 | @Component |
| @Configuration | 配置类 | @Configuration |
| @Bean | Bean定义 | @Bean public DataSource dataSource() |

### 2.2 Spring Cloud 注解

| 注解 | 作用 | 示例 |
|------|------|------|
| @EnableDiscoveryClient | 启用服务发现 | @EnableDiscoveryClient |
| @FeignClient | Feign客户端 | @FeignClient(value = "service") |
| @LoadBalanced | 负载均衡 | @LoadBalanced |

### 2.3 MyBatis-Plus 注解

| 注解 | 作用 | 示例 |
|------|------|------|
| @Mapper | Mapper接口 | @Mapper |
| @TableName | 表名映射 | @TableName("sys_user") |
| @TableId | 主键 | @TableId |
| @TableField | 字段映射 | @TableField("user_name") |

### 2.4 安全相关

| 注解/类 | 作用 | 示例 |
|---------|------|------|
| @PreAuthorize | 权限校验 | @PreAuthorize("@ss.hasPermi('user:list')") |
| SecurityUtils | 安全工具类 | SecurityUtils.getToken() |
| TokenService | Token管理 | tokenService.createToken() |

---

## 三、常用调试技巧

### 3.1 日志调试

```java
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

private static final Logger log = LoggerFactory.getLogger(YourClass.class);

log.info("用户登录: {}", username);
log.debug("详细信息: {}", data);
log.error("错误信息", e);
```

### 3.2 断点调试

1. 在IDEA中设置断点（点击行号旁边）
2. 启动调试模式（Shift+F9）
3. 使用调试工具查看变量和调用栈

### 3.3 接口测试

使用curl测试接口：
```bash
curl -X GET http://localhost:8080/system/user/list
curl -X POST http://localhost:8080/auth/login -H "Content-Type: application/json" -d '{"username":"admin","password":"admin123"}'
```

---

## 四、常见问题

### 4.1 服务无法启动

**可能原因**:
- 端口被占用
- Nacos未启动
- 数据库连接失败
- 配置错误

**解决方案**:
1. 检查端口占用：`lsof -i :8080`
2. 启动Nacos：`sh startup.sh -m standalone`
3. 检查数据库配置
4. 查看日志文件

### 4.2 接口404

**可能原因**:
- 路由配置错误
- 服务未注册到Nacos
- 请求路径错误

**解决方案**:
1. 检查路由配置
2. 查看Nacos服务列表
3. 确认请求路径

### 4.3 认证失败

**可能原因**:
- Token失效
- 权限不足
- 密码错误

**解决方案**:
1. 重新登录获取Token
2. 检查角色权限
3. 验证密码

---

## 五、学习资源

### 5.1 官方文档

| 资源 | 链接 |
|------|------|
| RuoYi 官方文档 | http://doc.ruoyi.vip |
| Spring Boot 官方文档 | https://docs.spring.io/spring-boot |
| Spring Cloud 官方文档 | https://docs.spring.io/spring-cloud |
| MyBatis-Plus 官方文档 | https://baomidou.com |
| Nacos 官方文档 | https://nacos.io |

### 5.2 视频教程

| 资源 | 说明 |
|------|------|
| B站 RuoYi教程 | 搜索"RuoYi教程" |
| Spring Boot教程 | 搜索"Spring Boot入门" |
| Spring Cloud教程 | 搜索"Spring Cloud入门" |

### 5.3 书籍推荐

| 书籍 | 作者 |
|------|------|
| 《Spring Boot实战》 | Craig Walls |
| 《Spring Cloud微服务实战》 | 翟永超 |
| 《深入浅出MyBatis技术原理与实战》 | 刘增辉 |

---

## 六、学习建议

### 6.1 学习方法

1. **先跑通项目**：确保环境正常，项目能运行
2. **理解流程**：从一个请求出发，追踪完整的调用链路
3. **模仿实践**：先模仿现有代码，再尝试修改和扩展
4. **逐步深入**：从简单到复杂，逐步理解各个模块

### 6.2 实践建议

1. **修改现有功能**：先修改现有代码，理解其工作原理
2. **添加新功能**：尝试添加新的接口和页面
3. **调试问题**：遇到问题时，通过日志和断点调试
4. **阅读源码**：深入阅读核心模块的源码

### 6.3 注意事项

1. **环境配置**：确保所有依赖服务版本正确
2. **代码规范**：遵循项目的代码规范
3. **安全意识**：注意密码加密和权限控制
4. **性能优化**：注意SQL优化和缓存使用

---

## 七、学习进度表

| 周数 | 学习内容 | 目标 |
|------|----------|------|
| 第1周 | 环境搭建、项目结构 | 成功运行项目 |
| 第2周 | 网关服务、认证服务 | 理解认证流程 |
| 第3周 | 系统服务、分层架构 | 理解CRUD实现 |
| 第4周 | Feign调用、代码生成 | 掌握服务间调用 |
| 第5周 | 扩展开发实战 | 独立开发新功能 |

---

## 八、总结

学习RuoYi Cloud后端需要循序渐进，从环境搭建开始，逐步深入理解各个模块的功能和实现原理。建议按照本指南的学习路线，结合官方文档和实践，逐步掌握微服务开发技能。

**关键步骤**:
1. 搭建环境，运行项目
2. 理解架构，追踪请求流程
3. 深入源码，理解核心逻辑
4. 实践扩展，开发新功能

祝你学习顺利！