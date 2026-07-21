# RuoYi Cloud 后端开发规范

## 一、命名规范

### 1.1 包命名

**规则**: 全部小写，使用反域名格式

**示例**:
```
com.ruoyi.system.controller
com.ruoyi.system.service
com.ruoyi.system.mapper
com.ruoyi.system.domain
```

### 1.2 类命名

**规则**: 大驼峰命名法（PascalCase）

| 类型 | 前缀/后缀 | 示例 |
|------|-----------|------|
| Controller | 以Controller结尾 | SysUserController |
| Service接口 | 以IService结尾 | ISysUserService |
| Service实现 | 以ServiceImpl结尾 | SysUserServiceImpl |
| Mapper接口 | 以Mapper结尾 | SysUserMapper |
| Entity实体 | 以Sys开头 | SysUser |
| DTO | 以DTO结尾 | UserDTO |
| VO | 以VO结尾 | UserVO |
| Config配置 | 以Config结尾 | RoutesConfig |
| Filter过滤器 | 以Filter结尾 | ValidateCodeFilter |

### 1.3 方法命名

**规则**: 小驼峰命名法（camelCase），动词开头

| 操作 | 前缀 | 示例 |
|------|------|------|
| 查询列表 | list | listUser |
| 查询单个 | get/select | getUserById |
| 新增 | add/insert | addUser |
| 修改 | update/edit | updateUser |
| 删除 | remove/delete | deleteUser |
| 批量删除 | batchDelete | batchDeleteUser |
| 导入 | import | importUser |
| 导出 | export | exportUser |

### 1.4 变量命名

**规则**: 小驼峰命名法（camelCase）

```java
private String userName;      // ✅ 正确
private String username;      // ✅ 正确（简洁）
private String user_name;     // ❌ 错误
private String UserName;      // ❌ 错误
```

### 1.5 常量命名

**规则**: 全部大写，下划线分隔

```java
public static final int MAX_SIZE = 100;
public static final String USER_KEY = "user:info";
```

### 1.6 数据库命名

**规则**: 
- 表名：小写，下划线分隔，前缀 `sys_`
- 字段名：小写，下划线分隔

**示例**:
```sql
CREATE TABLE sys_user (
    user_id BIGINT PRIMARY KEY,
    user_name VARCHAR(30),
    nick_name VARCHAR(30),
    password VARCHAR(100)
);
```

---

## 二、代码规范

### 2.1 类结构

**顺序**:
1. 包声明
2. import声明（按字母顺序排序）
3. 类注解（@RestController, @Service等）
4. 类注释（/** */格式）
5. 类声明
6. 成员变量（按功能分组）
7. 构造方法
8. 成员方法（按功能分组，public在前，private在后）

### 2.2 注释规范

**类注释**:
```java
/**
 * 用户管理控制器
 * 
 * @author ruoyi
 */
@RestController
@RequestMapping("/system/user")
public class SysUserController {
}
```

**方法注释**:
```java
/**
 * 查询用户列表
 *
 * @param user 用户信息
 * @return 用户列表
 */
@GetMapping("/list")
public TableDataInfo list(SysUser user) {
}
```

**方法内部注释**:
```java
// 查询用户信息
R<LoginUser> userResult = remoteUserService.getUserInfo(username, SecurityConstants.INNER);

// 验证用户状态
if (UserStatus.DISABLE.getCode().equals(user.getStatus())) {
    throw new ServiceException("用户已停用");
}
```

### 2.3 异常处理

**统一异常**:
```java
// 业务异常
throw new ServiceException("用户不存在");

// 参数异常
throw new IllegalArgumentException("参数错误");

// 运行时异常
throw new RuntimeException("系统错误");
```

**全局异常处理**:
```java
@RestControllerAdvice
public class GlobalExceptionHandler {
    
    @ExceptionHandler(ServiceException.class)
    public AjaxResult handleServiceException(ServiceException e) {
        return AjaxResult.error(e.getMessage());
    }
    
    @ExceptionHandler(Exception.class)
    public AjaxResult handleException(Exception e) {
        return AjaxResult.error("系统内部错误");
    }
}
```

### 2.4 日志规范

**日志级别**:

| 级别 | 使用场景 |
|------|----------|
| DEBUG | 调试信息，详细的执行流程 |
| INFO | 重要业务操作，如登录、数据变更 |
| WARN | 警告信息，如参数校验失败 |
| ERROR | 错误信息，如异常捕获 |

**日志使用**:
```java
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

private static final Logger log = LoggerFactory.getLogger(SysUserController.class);

log.info("用户登录成功: {}", username);
log.warn("参数校验失败: {}", e.getMessage());
log.error("系统错误", e);
```

---

## 三、Controller规范

### 3.1 注解使用

```java
@RestController
@RequestMapping("/system/user")
public class SysUserController {
    
    @Autowired
    private ISysUserService userService;
}
```

### 3.2 请求方法

| 操作 | HTTP方法 | 路径 |
|------|----------|------|
| 查询列表 | GET | /list |
| 查询单个 | GET | /{id} |
| 新增 | POST | / |
| 修改 | PUT | / |
| 删除 | DELETE | /{id} |
| 批量删除 | DELETE | /batch |

### 3.3 参数接收

**查询参数**:
```java
@GetMapping("/list")
public TableDataInfo list(SysUser user) {
    return userService.selectUserList(user);
}
```

**路径参数**:
```java
@GetMapping("/{userId}")
public AjaxResult getInfo(@PathVariable Long userId) {
    return AjaxResult.success(userService.selectUserById(userId));
}
```

**请求体**:
```java
@PostMapping
public AjaxResult add(@Validated @RequestBody SysUser user) {
    return toAjax(userService.insertUser(user));
}
```

### 3.4 响应格式

**成功响应**:
```java
// 普通响应
return AjaxResult.success(data);

// 分页响应
return TableDataInfo.build(pageInfo);

// 操作结果响应
return toAjax(affectedRows);
```

**失败响应**:
```java
return AjaxResult.error("操作失败");
```

---

## 四、Service规范

### 4.1 接口定义

```java
public interface ISysUserService {
    
    /**
     * 查询用户列表
     */
    public TableDataInfo selectUserList(SysUser user);
    
    /**
     * 查询用户信息
     */
    public SysUser selectUserById(Long userId);
    
    /**
     * 新增用户
     */
    public int insertUser(SysUser user);
    
    /**
     * 修改用户
     */
    public int updateUser(SysUser user);
    
    /**
     * 删除用户
     */
    public int deleteUserById(Long userId);
}
```

### 4.2 实现类

```java
@Service
public class SysUserServiceImpl implements ISysUserService {
    
    @Autowired
    private SysUserMapper userMapper;
    
    @Override
    public TableDataInfo selectUserList(SysUser user) {
        startPage();
        List<SysUser> list = userMapper.selectUserList(user);
        return getDataTable(list);
    }
}
```

### 4.3 事务管理

```java
@Service
public class SysUserServiceImpl implements ISysUserService {
    
    @Transactional(rollbackFor = Exception.class)
    public int insertUser(SysUser user) {
        // 新增用户
        userMapper.insertUser(user);
        
        // 分配角色
        if (StringUtils.isNotEmpty(user.getRoleIds())) {
            userMapper.insertUserRole(user.getUserId(), user.getRoleIds());
        }
        
        return 1;
    }
}
```

---

## 五、Mapper规范

### 5.1 接口定义

```java
@Mapper
public interface SysUserMapper {
    
    /**
     * 查询用户列表
     */
    public List<SysUser> selectUserList(SysUser user);
    
    /**
     * 查询用户信息
     */
    public SysUser selectUserById(Long userId);
    
    /**
     * 查询用户信息（包含角色）
     */
    public SysUser selectUserByIdWithRole(Long userId);
    
    /**
     * 新增用户
     */
    public int insertUser(SysUser user);
    
    /**
     * 修改用户
     */
    public int updateUser(SysUser user);
    
    /**
     * 删除用户
     */
    public int deleteUserById(Long userId);
}
```

### 5.2 XML编写

```xml
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE mapper PUBLIC "-//mybatis.org//DTD Mapper 3.0//EN" 
    "http://mybatis.org/dtd/mybatis-3-mapper.dtd">
<mapper namespace="com.ruoyi.system.mapper.SysUserMapper">
    
    <resultMap type="SysUser" id="SysUserResult">
        <id     property="userId"       column="user_id"       />
        <result property="userName"     column="user_name"     />
        <result property="nickName"     column="nick_name"     />
        <result property="password"     column="password"     />
        <result property="status"       column="status"       />
    </resultMap>
    
    <select id="selectUserList" parameterType="SysUser" resultMap="SysUserResult">
        select user_id, user_name, nick_name, status
        from sys_user
        <where>
            <if test="userName != null and userName != ''">
                and user_name like concat('%', #{userName}, '%')
            </if>
            <if test="status != null and status != ''">
                and status = #{status}
            </if>
        </where>
        order by user_id desc
    </select>
    
    <insert id="insertUser" parameterType="SysUser">
        insert into sys_user (user_name, nick_name, password, status)
        values (#{userName}, #{nickName}, #{password}, #{status})
    </insert>
</mapper>
```

---

## 六、Entity规范

### 6.1 实体类

```java
/**
 * 用户实体
 */
public class SysUser implements Serializable {
    
    private static final long serialVersionUID = 1L;
    
    /** 用户ID */
    private Long userId;
    
    /** 用户名 */
    private String userName;
    
    /** 昵称 */
    private String nickName;
    
    /** 密码 */
    private String password;
    
    /** 状态 */
    private String status;
    
    // Getter/Setter方法
    public Long getUserId() {
        return userId;
    }
    
    public void setUserId(Long userId) {
        this.userId = userId;
    }
    
    // ... 其他getter/setter
}
```

### 6.2 字段命名

**规则**: 驼峰命名，与数据库字段对应

| 数据库字段 | Java字段 |
|-----------|----------|
| user_id | userId |
| user_name | userName |
| nick_name | nickName |
| create_time | createTime |

---

## 七、Feign客户端规范

### 7.1 客户端定义

```java
@FeignClient(contextId = "remoteUserService", 
             value = ServiceNameConstants.SYSTEM_SERVICE, 
             fallbackFactory = RemoteUserFallbackFactory.class)
public interface RemoteUserService {
    
    @GetMapping("/user/info/{username}")
    public R<LoginUser> getUserInfo(@PathVariable("username") String username, 
                                     @RequestHeader(SecurityConstants.FROM_SOURCE) String source);
}
```

### 7.2 Fallback实现

```java
@Component
public class RemoteUserFallbackFactory implements FallbackFactory<RemoteUserService> {
    
    private static final Logger log = LoggerFactory.getLogger(RemoteUserFallbackFactory.class);
    
    @Override
    public RemoteUserService create(Throwable throwable) {
        log.error("用户服务调用失败:{}", throwable.getMessage());
        return new RemoteUserService() {
            @Override
            public R<LoginUser> getUserInfo(String username, String source) {
                return R.fail("调用用户服务失败");
            }
        };
    }
}
```

---

## 八、配置规范

### 8.1 配置类

```java
@Configuration
public class RoutesConfig {
    
    @Bean
    public RouteLocator customRouteLocator(RouteLocatorBuilder builder) {
        return builder.routes()
            .route("ruoyi-auth", r -> r.path("/auth/**")
                .filters(f -> f.stripPrefix(1))
                .uri("http://localhost:9200"))
            .build();
    }
}
```

### 8.2 配置文件

**YAML格式**:
```yaml
server:
  port: 8080

spring:
  application:
    name: ruoyi-gateway
  cloud:
    gateway:
      routes:
        - id: ruoyi-auth
          uri: http://localhost:9200
          predicates:
            - Path=/auth/**
```

---

## 九、安全规范

### 9.1 密码加密

```java
// 加密
String encryptedPassword = SecurityUtils.encryptPassword(password);

// 验证
boolean isMatch = SecurityUtils.matchesPassword(rawPassword, encodedPassword);
```

### 9.2 Token验证

```java
// 获取Token
String token = SecurityUtils.getToken(request);

// 验证Token
LoginUser loginUser = tokenService.getLoginUser(request);
```

### 9.3 接口权限

```java
// 权限注解
@PreAuthorize("@ss.hasPermi('system:user:list')")
@GetMapping("/list")
public TableDataInfo list(SysUser user) {
}

// 角色注解
@PreAuthorize("@ss.hasRole('admin')")
@GetMapping("/admin")
public AjaxResult admin() {
}
```

---

## 十、代码审查要点

| 检查项 | 说明 |
|--------|------|
| 命名规范 | 类名、方法名、变量名是否符合规范 |
| 注释完整 | 类、方法是否有适当注释 |
| 异常处理 | 是否有统一的异常处理 |
| 日志记录 | 是否有适当的日志记录 |
| 事务管理 | 数据库操作是否有事务注解 |
| 权限控制 | 接口是否有权限校验 |
| 代码重复 | 是否有重复代码需要抽取 |
| 性能优化 | 是否有性能问题（如N+1查询） |
| 安全隐患 | 是否有SQL注入、XSS等安全问题 |

---

## 十一、开发流程

1. **需求分析**：理解业务需求
2. **设计数据库**：设计表结构
3. **生成代码**：使用代码生成器生成基础代码
4. **实现业务**：编写业务逻辑
5. **单元测试**：编写测试用例
6. **代码审查**：提交代码审查
7. **部署测试**：部署到测试环境
8. **上线发布**：部署到生产环境