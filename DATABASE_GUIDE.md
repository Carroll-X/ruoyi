# RuoYi Cloud 数据库查看指南

## 一、数据库概述

本项目使用 **MySQL 8.0+** 作为数据库管理系统，数据库名为 `ruoyi_cloud`。

## 二、数据库配置

### 2.1 配置来源

数据库配置通过 **Nacos 配置中心** 管理，具体配置文件为：
- `application-dev.yml` - 开发环境配置
- `ruoyi-auth-dev.yml` - 认证服务配置
- `ruoyi-system-dev.yml` - 系统服务配置

### 2.2 默认配置

| 配置项 | 值 |
|-------|---|
| 数据库名 | `ruoyi_cloud` |
| 用户名 | `root` |
| 密码 | `123456` |
| 端口 | `3306` |
| 主机 | `localhost` |

## 三、SQL脚本位置

项目的SQL脚本位于 [sql/](file:///Users/zhouyuxi/RouYi/sql/) 目录：

| 文件 | 说明 |
|------|------|
| [ry_20260417.sql](file:///Users/zhouyuxi/RouYi/sql/ry_20260417.sql) | 核心业务表结构和初始化数据 |
| [ry_config_20260611.sql](file:///Users/zhouyuxi/RouYi/sql/ry_config_20260611.sql) | 系统配置数据 |
| [quartz.sql](file:///Users/zhouyuxi/RouYi/sql/quartz.sql) | 定时任务表结构 |
| [ry_seata_20210128.sql](file:///Users/zhouyuxi/RouYi/sql/ry_seata_20210128.sql) | Seata分布式事务表结构 |

## 四、查看数据库的方法

### 方法一：使用命令行（MySQL CLI）

```bash
# 连接数据库
mysql -u root -p123456 ruoyi_cloud

# 查看所有表
SHOW TABLES;

# 查看表结构（以用户表为例）
DESCRIBE sys_user;

# 查询用户数据
SELECT user_id, user_name, nick_name, dept_id FROM sys_user;

# 查询部门数据
SELECT dept_id, dept_name, parent_id FROM sys_dept;

# 查询角色数据
SELECT role_id, role_name, role_key FROM sys_role;

# 查询菜单数据
SELECT menu_id, menu_name, path, component FROM sys_menu;
```

### 方法二：使用可视化工具

推荐使用以下工具：

1. **Navicat** - 功能强大的数据库管理工具
2. **DataGrip** - JetBrains出品，支持多种数据库
3. **MySQL Workbench** - MySQL官方工具，免费

连接信息：
- 主机：`localhost`
- 端口：`3306`
- 用户名：`root`
- 密码：`123456`
- 数据库：`ruoyi_cloud`

### 方法三：使用Docker（如果使用Docker部署）

```bash
# 进入MySQL容器
docker exec -it mysql bash

# 连接数据库
mysql -u root -p123456 ruoyi_cloud
```

## 五、核心表结构说明

### 5.1 用户表 (sys_user)

| 字段 | 类型 | 说明 |
|------|------|------|
| user_id | bigint | 用户ID |
| user_name | varchar(30) | 用户账号 |
| nick_name | varchar(30) | 用户昵称 |
| password | varchar(100) | 密码（BCrypt加密） |
| dept_id | bigint | 部门ID |
| status | char(1) | 状态（0正常 1停用） |

### 5.2 部门表 (sys_dept)

| 字段 | 类型 | 说明 |
|------|------|------|
| dept_id | bigint | 部门ID |
| parent_id | bigint | 父部门ID |
| dept_name | varchar(30) | 部门名称 |
| order_num | int | 排序号 |

### 5.3 角色表 (sys_role)

| 字段 | 类型 | 说明 |
|------|------|------|
| role_id | bigint | 角色ID |
| role_name | varchar(30) | 角色名称 |
| role_key | varchar(100) | 角色标识 |
| data_scope | char(1) | 数据范围 |

### 5.4 菜单表 (sys_menu)

| 字段 | 类型 | 说明 |
|------|------|------|
| menu_id | bigint | 菜单ID |
| menu_name | varchar(50) | 菜单名称 |
| path | varchar(200) | 路由路径 |
| component | varchar(255) | 组件路径 |
| type | char(1) | 菜单类型（目录、菜单、按钮） |

### 5.5 用户角色关联表 (sys_user_role)

| 字段 | 类型 | 说明 |
|------|------|------|
| user_id | bigint | 用户ID |
| role_id | bigint | 角色ID |

### 5.6 角色菜单关联表 (sys_role_menu)

| 字段 | 类型 | 说明 |
|------|------|------|
| role_id | bigint | 角色ID |
| menu_id | bigint | 菜单ID |

## 六、常用查询示例

### 6.1 查询用户及其角色

```sql
SELECT 
    u.user_id,
    u.user_name,
    u.nick_name,
    r.role_name
FROM sys_user u
LEFT JOIN sys_user_role ur ON u.user_id = ur.user_id
LEFT JOIN sys_role r ON ur.role_id = r.role_id
WHERE u.del_flag = '0';
```

### 6.2 查询角色及其权限

```sql
SELECT 
    r.role_id,
    r.role_name,
    m.menu_name,
    m.perms
FROM sys_role r
LEFT JOIN sys_role_menu rm ON r.role_id = rm.role_id
LEFT JOIN sys_menu m ON rm.menu_id = m.menu_id
WHERE m.type = 'F'; -- F表示按钮权限
```

### 6.3 查询部门树形结构

```sql
SELECT 
    dept_id,
    parent_id,
    dept_name,
    ancestors
FROM sys_dept
WHERE del_flag = '0'
ORDER BY order_num;
```

### 6.4 查询登录日志

```sql
SELECT 
    info_id,
    user_name,
    ipaddr,
    login_status,
    login_time
FROM sys_logininfor
ORDER BY login_time DESC
LIMIT 20;
```

### 6.5 查询操作日志

```sql
SELECT 
    oper_id,
    title,
    oper_type,
    oper_name,
    create_time
FROM sys_operlog
ORDER BY create_time DESC
LIMIT 20;
```

## 七、初始化数据库

如果需要重新初始化数据库：

```bash
# 进入项目目录
cd /Users/zhouyuxi/RouYi

# 创建数据库
mysql -u root -p123456 -e "CREATE DATABASE IF NOT EXISTS ruoyi_cloud DEFAULT CHARACTER SET utf8mb4;"

# 导入核心数据
mysql -u root -p123456 ruoyi_cloud < sql/ry_20260417.sql

# 导入配置数据
mysql -u root -p123456 ruoyi_cloud < sql/ry_config_20260611.sql

# 导入定时任务数据（可选）
mysql -u root -p123456 ruoyi_cloud < sql/quartz.sql
```

## 八、注意事项

1. **密码加密**：用户密码使用 BCrypt 加密，明文密码 `admin123` 对应的密文为：
   ```
   $2a$10$7JB720yubVSZvUI0rEqK/.VqGOZTH.ulu33dHOiBE8ByOhJIrdAu2
   ```

2. **删除标志**：`del_flag` 字段为 `0` 表示存在，`2` 表示逻辑删除

3. **字符编码**：数据库使用 `utf8mb4` 编码，支持 emoji 表情

4. **数据权限**：角色的 `data_scope` 字段控制数据访问范围
   - `1`：全部数据权限
   - `2`：自定义数据权限
   - `3`：本部门数据权限
   - `4`：本部门及以下数据权限

## 九、数据备份与恢复

### 9.1 备份数据库

```bash
mysqldump -u root -p123456 ruoyi_cloud > backup.sql
```

### 9.2 恢复数据库

```bash
mysql -u root -p123456 ruoyi_cloud < backup.sql
```