# AI 后端操作规范

## 一、操作前检查清单

### 1.1 通用检查

| 序号 | 检查项 | 说明 |
|------|--------|------|
| 1 | 查阅开发规范 | 阅读 ../BACKEND_STANDARDS.md |
| 2 | 查阅框架文档 | 阅读 ../BACKEND_FRAMEWORK.md |
| 3 | 确认操作范围 | 确定涉及的模块和文件 |
| 4 | 检查服务状态 | 确认相关服务是否运行 |
| 5 | 备份重要文件 | 修改前备份关键配置文件 |

### 1.2 代码修改检查

| 序号 | 检查项 | 说明 |
|------|--------|------|
| 1 | 命名规范 | 遵循大驼峰/小驼峰命名规则 |
| 2 | 类结构 | 遵循Controller→Service→Mapper→Entity分层 |
| 3 | 异常处理 | 检查是否有try-catch和全局异常处理 |
| 4 | 日志记录 | 确认关键操作有日志记录 |
| 5 | 参数校验 | 确认参数有@Valid或自定义校验 |

---

## 二、模块操作规范

### 2.1 网关服务（ruoyi-gateway）

#### 2.1.1 路由配置

**操作规范**:
- 修改路由配置前，必须确认当前路由规则
- 添加新路由时，确保路径不与现有路由冲突
- 修改路由后，必须重启网关服务生效

**关键文件**:
- `ruoyi-gateway/src/main/java/com/ruoyi/gateway/config/RoutesConfig.java`

**禁止操作**:
- 禁止删除默认路由配置
- 禁止修改认证服务路由（/auth/**）
- 禁止修改系统服务路由（/system/**）

#### 2.1.2 过滤器配置

**操作规范**:
- 修改过滤器前，必须理解其工作原理
- 添加新过滤器时，确保不影响现有功能
- 禁用过滤器时，必须记录原因

**关键文件**:
- `ruoyi-gateway/src/main/java/com/ruoyi/gateway/filter/ValidateCodeFilter.java`

**需要用户确认的操作**:
- 修改验证码过滤器逻辑
- 添加新的全局过滤器

### 2.2 认证服务（ruoyi-auth）

#### 2.2.1 登录逻辑

**操作规范**:
- 修改登录逻辑前，必须理解完整流程
- 修改密码验证时，确保加密方式一致
- 修改Token生成逻辑时，确保前后端兼容

**关键文件**:
- `ruoyi-auth/src/main/java/com/ruoyi/auth/service/SysLoginService.java`
- `ruoyi-auth/src/main/java/com/ruoyi/auth/controller/TokenController.java`

**禁止操作**:
- 禁止修改密码加密方式
- 禁止修改Token有效期

**需要用户确认的操作**:
- 修改登录接口参数
- 修改Token生成逻辑

#### 2.2.2 用户服务调用

**操作规范**:
- 修改Feign调用前，确认接口定义一致
- 添加新的Feign调用时，确保服务已注册

**关键文件**:
- `ruoyi-api/ruoyi-api-system/src/main/java/com/ruoyi/system/api/RemoteUserService.java`

### 2.3 系统服务（ruoyi-system）

#### 2.3.1 Controller层

**操作规范**:
- 新增Controller时，遵循命名规范（XXXController）
- 添加接口时，确保权限注解正确（@PreAuthorize）
- 参数校验使用@Valid注解

**示例**:
```java
@RestController
@RequestMapping("/system/user")
public class SysUserController {
    
    @Autowired
    private ISysUserService userService;
    
    @GetMapping("/list")
    @PreAuthorize("@ss.hasPermi('system:user:list')")
    public TableDataInfo list(SysUser user) {
        return userService.selectUserList(user);
    }
}
```

#### 2.3.2 Service层

**操作规范**:
- 新增Service时，先创建接口（IXXXService），再创建实现（XXXServiceImpl）
- 业务逻辑必须在Service层实现
- 事务注解使用@Transactional

**示例**:
```java
public interface ISysUserService {
    TableDataInfo selectUserList(SysUser user);
}

@Service
public class SysUserServiceImpl implements ISysUserService {
    @Override
    @Transactional
    public TableDataInfo selectUserList(SysUser user) {
        // 业务逻辑
    }
}
```

#### 2.3.3 Mapper层

**操作规范**:
- 新增Mapper时，遵循命名规范（XXXMapper）
- SQL语句使用MyBatis-Plus的Wrapper
- 复杂SQL写在XML文件中

**示例**:
```java
@Mapper
public interface SysUserMapper extends BaseMapper<SysUser> {
    List<SysUser> selectUserList(SysUser user);
}
```

#### 2.3.4 Entity层

**操作规范**:
- 新增Entity时，遵循命名规范（SysXXX）
- 使用MyBatis-Plus注解（@TableName, @TableId, @TableField）
- 继承BaseEntity获取通用字段

**示例**:
```java
@TableName("sys_user")
public class SysUser extends BaseEntity {
    @TableId
    private Long userId;
    private String userName;
    private String nickName;
    private String password;
}
```

### 2.4 配置文件操作

#### 2.4.1 application.yml

**操作规范**:
- 修改配置前，必须备份原文件
- 修改数据库连接配置时，必须用户确认
- 修改端口配置时，必须确认不冲突

**禁止操作**:
- 禁止修改数据库密码（明文）
- 禁止修改Redis密码（明文）

**需要用户确认的操作**:
- 修改数据库连接地址
- 修改服务端口
- 修改日志级别

#### 2.4.2 bootstrap.yml

**操作规范**:
- 修改Nacos配置前，确认Nacos服务运行正常
- 修改配置前缀时，确保与Nacos配置一致

**需要用户确认的操作**:
- 修改Nacos地址
- 修改配置命名空间
- 修改配置分组

---

## 三、数据库操作规范

### 3.1 SQL脚本

**操作规范**:
- 修改数据库前，必须先备份
- SQL脚本放在sql/目录下
- 脚本命名包含日期（如 ry_20260417.sql）

**禁止操作**:
- 禁止直接删除表
- 禁止直接修改生产数据

**需要用户确认的操作**:
- 创建新表
- 修改表结构
- 删除数据

### 3.2 数据库连接

**操作规范**:
- 测试数据库连接前，确认服务运行
- 使用MySQL 8.0+版本
- 使用UTF-8编码

---

## 四、服务启动规范

### 4.1 启动顺序

| 顺序 | 服务 | 端口 | 说明 |
|------|------|------|------|
| 1 | Nacos | 8848 | 注册/配置中心 |
| 2 | Redis | 6379 | 缓存服务 |
| 3 | MySQL | 3306 | 数据库服务 |
| 4 | ruoyi-gateway | 8080 | 网关服务 |
| 5 | ruoyi-auth | 9200 | 认证服务 |
| 6 | ruoyi-system | 9201 | 系统服务 |
| 7 | ruoyi-gen | 9202 | 代码生成服务 |
| 8 | ruoyi-file | 9300 | 文件服务 |
| 9 | ruoyi-job | 9203 | 定时任务服务 |

### 4.2 启动命令

**开发环境**:
```bash
mvn spring-boot:run -pl ruoyi-gateway
mvn spring-boot:run -pl ruoyi-auth
mvn spring-boot:run -pl ruoyi-modules/ruoyi-system
```

**生产环境**:
```bash
java -jar ruoyi-gateway.jar
java -jar ruoyi-auth.jar
java -jar ruoyi-system.jar
```

---

## 五、代码生成器使用规范

### 5.1 使用流程

**步骤1**: 配置数据库表
- 在数据库中创建新表
- 确保表结构符合规范

**步骤2**: 使用代码生成器
- 登录系统 → 系统工具 → 代码生成
- 导入表结构
- 配置生成选项

**步骤3**: 下载并导入代码
- 下载生成的代码包
- 解压到对应模块目录

**步骤4**: 配置菜单和权限
- 在系统菜单中添加新菜单
- 配置权限标识

### 5.2 注意事项

- 生成代码后，需要手动添加路由配置
- 生成代码后，需要重启服务生效
- 生成代码的命名规范遵循项目规范

---

## 六、Feign调用规范

### 6.1 客户端定义

**操作规范**:
- Feign客户端放在ruoyi-api模块中
- 使用@FeignClient注解
- 定义Fallback类处理熔断

**示例**:
```java
@FeignClient(contextId = "remoteUserService", value = ServiceNameConstants.SYSTEM_SERVICE, fallbackFactory = RemoteUserFallbackFactory.class)
public interface RemoteUserService {
    
    @GetMapping("/user/getInfo/{username}")
    R<UserInfo> getUserInfo(@PathVariable("username") String username);
}
```

### 6.2 Fallback实现

**操作规范**:
- Fallback类必须实现对应的接口
- 使用@Slf4j记录错误日志
- 返回友好的错误提示

**示例**:
```java
@Component
public class RemoteUserFallbackFactory implements FallbackFactory<RemoteUserService> {
    
    private static final Logger log = LoggerFactory.getLogger(RemoteUserFallbackFactory.class);
    
    @Override
    public RemoteUserService create(Throwable throwable) {
        log.error("用户服务调用失败:{}", throwable.getMessage());
        return new RemoteUserService() {
            @Override
            public R<UserInfo> getUserInfo(String username) {
                return R.fail("用户服务不可用");
            }
        };
    }
}
```

---

## 七、日志规范

### 7.1 日志级别

| 级别 | 用途 | 使用场景 |
|------|------|----------|
| DEBUG | 调试信息 | 开发调试，详细变量输出 |
| INFO | 业务信息 | 关键业务操作记录 |
| WARN | 警告信息 | 需要关注的潜在问题 |
| ERROR | 错误信息 | 异常和错误记录 |

### 7.2 日志使用

**操作规范**:
- 使用SLF4J接口
- 使用参数化日志（避免字符串拼接）
- 异常日志必须包含堆栈信息

**示例**:
```java
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

private static final Logger log = LoggerFactory.getLogger(SysLoginService.class);

log.info("用户登录成功: {}", username);
log.error("登录失败", e);
```

---

## 八、常见问题处理

### 8.1 服务启动失败

**排查步骤**:
1. 检查端口是否被占用
2. 检查Nacos连接是否正常
3. 检查数据库连接是否正常
4. 检查Redis连接是否正常
5. 查看日志文件定位错误

### 8.2 接口返回404

**排查步骤**:
1. 检查网关路由配置
2. 检查服务是否注册到Nacos
3. 检查Controller路径配置
4. 检查请求方式是否匹配

### 8.3 认证失败

**排查步骤**:
1. 检查Token是否有效
2. 检查权限配置是否正确
3. 检查用户角色是否正确
4. 检查@PreAuthorize注解配置

---

## 九、引用规范

| 文件 | 用途 |
|------|------|
| ../BACKEND_STANDARDS.md | 后端开发规范 |
| ../BACKEND_FRAMEWORK.md | 后端框架文档 |
| ../BACKEND_LEARNING_GUIDE.md | 后端学习指南 |