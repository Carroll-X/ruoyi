# RuoYi-Cloud 项目启动指南

## 一、环境要求

| 软件 | 版本 | 说明 |
|------|------|------|
| JDK | 17 | 项目自带路径：`tools/jdk-17.0.9.jdk` |
| Maven | 3.9+ | 项目自带路径：`tools/apache-maven-3.9.6` |
| MySQL | 8.0+ | 数据库，端口 3306 |
| Redis | 6.0+ | 缓存，端口 6379 |
| Node.js | 16+ | 前端构建 |
| npm | 8+ | 前端依赖管理 |

## 二、环境变量配置

```bash
# 进入项目根目录
cd /Users/zhouyuxi/RouYi

# 设置 JAVA_HOME
export JAVA_HOME=/Users/zhouyuxi/RouYi/tools/jdk-17.0.9.jdk/Contents/Home

# 设置 Maven 路径
export MAVEN_HOME=/Users/zhouyuxi/RouYi/tools/apache-maven-3.9.6
export PATH=$JAVA_HOME/bin:$MAVEN_HOME/bin:$PATH

# 验证环境
java -version
mvn -version
```

## 三、服务端口一览

| 服务 | 端口 | 说明 |
|------|------|------|
| MySQL | 3306 | 数据库 |
| Redis | 6379 | 缓存 |
| Nacos | 8848 | 注册中心 & 配置中心（API） |
| Nacos 控制台 | 8081 | Nacos Web UI 管理界面 |
| ruoyi-gateway | 8080 | 网关服务 |
| ruoyi-auth | 9200 | 认证服务 |
| ruoyi-system | 9201 | 系统服务 |
| ruoyi-gen | 9202 | 代码生成服务 |
| ruoyi-job | 9203 | 定时任务服务 |
| ruoyi-file | 9300 | 文件服务 |
| ruoyi-monitor | 9100 | 监控服务 |
| ruoyi-ui | 1024 | 前端页面 |

## 四、启动顺序

```
1. MySQL → 2. Redis → 3. Nacos → 4. 微服务 → 5. 前端
```

## 五、详细启动步骤

### 步骤 1：启动 MySQL

```bash
# 检查 MySQL 状态
ps aux | grep mysqld

# 启动 MySQL（如未运行）
# macOS 使用 brew
brew services start mysql

# 或直接启动
/usr/local/mysql/bin/mysqld_safe --skip-grant-tables &
```

### 步骤 2：启动 Redis

```bash
# 检查 Redis 状态
redis-cli ping

# 启动 Redis（如未运行）
brew services start redis

# 或直接启动
redis-server /path/to/redis.conf
```

### 步骤 3：启动 Nacos

```bash
# 进入 Nacos 目录
cd /Users/zhouyuxi/RouYi/tools/nacos/bin

# 单机模式启动
sh startup.sh -m standalone

# 查看 Nacos 日志
tail -f /Users/zhouyuxi/RouYi/tools/nacos/logs/nacos.log

# Nacos 控制台地址：http://localhost:8081
# Nacos API 地址：http://localhost:8848/nacos
# 默认账号密码：nacos / nacos
```

### 步骤 4：初始化数据库（首次运行）

```bash
# 创建数据库
mysql -u root -e "CREATE DATABASE IF NOT EXISTS ruoyi_cloud DEFAULT CHARACTER SET utf8mb4;"

# 导入核心数据
mysql -u root ruoyi_cloud < /Users/zhouyuxi/RouYi/sql/ry_20260417.sql

# 导入配置数据
mysql -u root ruoyi_cloud < /Users/zhouyuxi/RouYi/sql/ry_config_20260611.sql

# 导入定时任务数据（可选）
mysql -u root ruoyi_cloud < /Users/zhouyuxi/RouYi/sql/quartz.sql
```

### 步骤 5：配置 Nacos（首次运行）

启动 Nacos 后，访问 http://localhost:8081 登录，添加以下配置：

#### 5.1 application-dev.yml（共享配置）

```yaml
# 数据源配置
spring:
  datasource:
    type: com.alibaba.druid.pool.DruidDataSource
    driverClassName: com.mysql.cj.jdbc.Driver
    druid:
      master:
        url: jdbc:mysql://localhost:3306/ruoyi_cloud?useUnicode=true&characterEncoding=utf8&zeroDateTimeBehavior=convertToNull&useSSL=true&serverTimezone=GMT%2B8
        username: root
        password: 你的MySQL密码
      initialSize: 5
      minIdle: 10
      maxActive: 20
  data:
    redis:
      host: localhost
      port: 6379
      password: 
      database: 0
      timeout: 10s
      lettuce:
        pool:
          max-active: 200
          max-wait: -1ms
          max-idle: 10
          min-idle: 0

# MyBatis配置
mybatis:
  mapperLocations: classpath*:mapper/**/*Mapper.xml
  typeAliasesPackage: com.ruoyi.**.domain
  configuration:
    map-underscore-to-camel-case: true

# Token配置
token:
  header: Authorization
  expiresIn: 720
  secret: ruoyi-secret-key-20260721-abcdefghijklmnopqrstuvwxyz1234567890
```

#### 5.2 ruoyi-auth-dev.yml

```yaml
# 认证服务配置（一般继承 application-dev.yml）
```

#### 5.3 ruoyi-system-dev.yml

```yaml
# 系统服务配置（一般继承 application-dev.yml）
```

#### 5.4 ruoyi-gen-dev.yml

```yaml
# 代码生成服务配置
gen:
  code:
    # 生成代码路径
    outputPath: /Users/zhouyuxi/RouYi/generated
```

### 步骤 6：编译后端项目

```bash
# 回到项目根目录
cd /Users/zhouyuxi/RouYi

# 清理并编译（首次运行或代码有变更时）
mvn clean install -DskipTests

# 注意：编译需要较长时间，约 5-10 分钟
```

### 步骤 7：启动微服务

按以下顺序启动各个微服务（每个服务启动后等待日志出现 "Started" 字样再启动下一个）：

#### 7.1 启动网关服务（最先启动）

```bash
cd /Users/zhouyuxi/RouYi
$JAVA_HOME/bin/java -jar ruoyi-gateway/target/ruoyi-gateway.jar
# 端口：8080
```

#### 7.2 启动认证服务

```bash
cd /Users/zhouyuxi/RouYi
$JAVA_HOME/bin/java -jar ruoyi-auth/target/ruoyi-auth.jar
# 端口：9200
```

#### 7.3 启动系统服务

```bash
cd /Users/zhouyuxi/RouYi
$JAVA_HOME/bin/java -jar ruoyi-modules/ruoyi-system/target/ruoyi-system.jar
# 端口：9201
```

#### 7.4 启动代码生成服务

```bash
cd /Users/zhouyuxi/RouYi
$JAVA_HOME/bin/java -jar ruoyi-modules/ruoyi-gen/target/ruoyi-gen.jar
# 端口：9202
```

#### 7.5 启动定时任务服务（可选）

```bash
cd /Users/zhouyuxi/RouYi
$JAVA_HOME/bin/java -jar ruoyi-modules/ruoyi-job/target/ruoyi-job.jar
# 端口：9203
```

#### 7.6 启动文件服务（可选）

```bash
cd /Users/zhouyuxi/RouYi
$JAVA_HOME/bin/java -jar ruoyi-modules/ruoyi-file/target/ruoyi-file.jar
# 端口：9300
```

#### 7.7 启动监控服务（可选）

```bash
cd /Users/zhouyuxi/RouYi
$JAVA_HOME/bin/java -jar ruoyi-visual/ruoyi-monitor/target/ruoyi-monitor.jar
# 端口：9100
```

### 步骤 8：启动前端

```bash
# 进入前端目录
cd /Users/zhouyuxi/RouYi/ruoyi-ui

# 安装依赖（首次运行）
npm install

# 启动开发服务器
npm run dev

# 前端地址：http://localhost:1024
```

## 六、快速启动脚本（简化版）

### 6.1 后端快速启动（需要已编译）

```bash
#!/bin/bash
# save as start-backend.sh

cd /Users/zhouyuxi/RouYi
export JAVA_HOME=/Users/zhouyuxi/RouYi/tools/jdk-17.0.9.jdk/Contents/Home

echo "启动网关服务..."
$JAVA_HOME/bin/java -jar ruoyi-gateway/target/ruoyi-gateway.jar &
sleep 30

echo "启动认证服务..."
$JAVA_HOME/bin/java -jar ruoyi-auth/target/ruoyi-auth.jar &
sleep 30

echo "启动系统服务..."
$JAVA_HOME/bin/java -jar ruoyi-modules/ruoyi-system/target/ruoyi-system.jar &
sleep 30

echo "启动代码生成服务..."
$JAVA_HOME/bin/java -jar ruoyi-modules/ruoyi-gen/target/ruoyi-gen.jar &

echo "所有服务启动完成！"
echo "前端页面：http://localhost:1024"
```

### 6.2 停止所有服务

```bash
#!/bin/bash
# save as stop-all.sh

echo "停止所有 Java 服务..."
pkill -f ruoyi-gateway
pkill -f ruoyi-auth
pkill -f ruoyi-system
pkill -f ruoyi-gen
pkill -f ruoyi-job
pkill -f ruoyi-file
pkill -f ruoyi-monitor

echo "等待服务停止..."
sleep 5

echo "服务已停止！"
```

### 6.3 一键启动（包含 MySQL/Redis/Nacos 检查）

```bash
#!/bin/bash
# save as start-all.sh

echo "=== 检查环境 ==="
export JAVA_HOME=/Users/zhouyuxi/RouYi/tools/jdk-17.0.9.jdk/Contents/Home
export MAVEN_HOME=/Users/zhouyuxi/RouYi/tools/apache-maven-3.9.6
export PATH=$JAVA_HOME/bin:$MAVEN_HOME/bin:$PATH

# 检查 MySQL
if ! mysql -u root -e "SELECT 1" 2>/dev/null; then
    echo "警告：MySQL 未启动，请先启动 MySQL"
fi

# 检查 Redis
if ! redis-cli ping 2>/dev/null | grep -q PONG; then
    echo "警告：Redis 未启动，请先启动 Redis"
fi

# 检查 Nacos
if ! curl -s http://localhost:8848/nacos/ > /dev/null 2>&1; then
    echo "警告：Nacos 未启动，请先启动 Nacos"
fi

cd /Users/zhouyuxi/RouYi

echo "=== 编译项目 ==="
mvn clean install -DskipTests -q

echo "=== 启动后端服务 ==="
$JAVA_HOME/bin/java -jar ruoyi-gateway/target/ruoyi-gateway.jar &
sleep 20

$JAVA_HOME/bin/java -jar ruoyi-auth/target/ruoyi-auth.jar &
sleep 20

$JAVA_HOME/bin/java -jar ruoyi-modules/ruoyi-system/target/ruoyi-system.jar &
sleep 20

$JAVA_HOME/bin/java -jar ruoyi-modules/ruoyi-gen/target/ruoyi-gen.jar &

echo "=== 启动前端 ==="
cd ruoyi-ui
npm install
npm run dev &

echo ""
echo "=== 启动完成 ==="
echo "前端地址: http://localhost:1024"
echo "登录账号: admin / admin123"
```

## 七、登录信息

| 项目 | 值 |
|------|---|
| 前端地址 | http://localhost:1024 |
| 用户名 | admin |
| 密码 | admin123 |
| Nacos 控制台 | http://localhost:8081 |
| Nacos 账号 | nacos |
| Nacos 密码 | nacos |

## 八、常见问题

### 8.1 端口被占用

```bash
# 查看占用端口的进程
lsof -i :端口号

# 释放端口
lsof -ti :端口号 | xargs kill -9

# 示例：释放 8080 端口
lsof -ti :8080 | xargs kill -9
```

### 8.2 Maven 编译失败

```bash
# 清理并重新编译
mvn clean install -DskipTests

# 检查 Maven 设置
mvn -version
```

### 8.3 Nacos 连接失败

```bash
# 检查 Nacos 是否启动
curl http://localhost:8848/nacos/  # API 检查
# 或访问控制台
# http://localhost:8081

# 查看 Nacos 日志
tail -f /Users/zhouyuxi/RouYi/tools/nacos/logs/nacos.log
```

### 8.4 数据库连接失败

```bash
# 检查 MySQL 状态
mysql -u root -p

# 检查数据库是否存在
mysql -u root -e "SHOW DATABASES LIKE 'ruoyi_cloud';"

# 重新导入数据
mysql -u root ruoyi_cloud < /Users/zhouyuxi/RouYi/sql/ry_20260417.sql
```

### 8.5 前端依赖安装失败

```bash
# 清除缓存并重新安装
cd /Users/zhouyuxi/RouYi/ruoyi-ui
rm -rf node_modules
npm cache clean --force
npm install

# 如果下载慢，可使用淘宝镜像
npm install --registry=https://registry.npmmirror.com
```

### 8.6 JWT 签名错误

```bash
# 确保 Token 密钥一致
# 检查 ruoyi-common/ruoyi-common-core/src/main/java/com/ruoyi/common/core/constant/TokenConstants.java
# 密钥长度需 >= 64 字符

# 重新编译并重启服务
mvn clean install -DskipTests
```

## 九、验证服务是否正常

### 9.1 检查所有服务是否启动

```bash
# 检查 Java 进程
ps aux | grep java

# 检查端口是否监听
lsof -i :8080  # 网关
lsof -i :9200  # 认证
lsof -i :9201  # 系统
```

### 9.2 测试接口

```bash
# 测试登录接口
curl -X POST http://localhost:8080/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"admin","password":"admin123"}'

# 测试获取用户信息
TOKEN="上一步返回的access_token"
curl http://localhost:8080/system/user/getInfo \
  -H "Authorization: Bearer $TOKEN"
```

### 9.3 查看 Nacos 注册的服务

```bash
# 访问 Nacos 控制台
# http://localhost:8081
# 用户名: nacos
# 密码: nacos
# 在"服务管理"中查看已注册的服务
```

## 十、附录

### 10.1 项目目录结构

```
RouYi/
├── ruoyi-gateway/      # 网关服务 (8080)
├── ruoyi-auth/         # 认证服务 (9200)
├── ruoyi-modules/
│   ├── ruoyi-system/   # 系统服务 (9201)
│   ├── ruoyi-gen/      # 代码生成服务 (9202)
│   ├── ruoyi-job/      # 定时任务服务 (9203)
│   └── ruoyi-file/     # 文件服务 (9300)
├── ruoyi-visual/
│   └── ruoyi-monitor/  # 监控服务 (9100)
├── ruoyi-common/       # 公共模块
├── ruoyi-api/          # API 接口模块
├── ruoyi-ui/           # 前端项目 (1024)
├── sql/                # SQL 脚本
├── tools/
│   ├── jdk-17.0.9.jdk/ # JDK 17
│   ├── apache-maven-3.9.6/ # Maven
│   └── nacos/          # Nacos 3.0.2
└── docker/             # Docker 配置
```

### 10.2 技术栈

| 组件 | 版本 |
|------|------|
| Spring Boot | 4.0.6 |
| Spring Cloud | 2025.1.1 |
| Spring Cloud Alibaba | 2025.1.0.0 |
| MyBatis Plus | 4.0.1 |
| Druid | 1.2.28 |
| MySQL | 8.0+ |
| Redis | 6.0+ |
| Nacos | 3.0.2 |
| Vue | 2.6.12 |
| Element UI | 2.15.14 |