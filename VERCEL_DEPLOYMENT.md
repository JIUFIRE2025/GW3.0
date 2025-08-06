# Vercel 部署指南

## 准备工作

### 1. 数据库准备
由于Vercel不提供PostgreSQL数据库，您需要使用外部数据库服务：

**推荐选项：**
- **Supabase** (免费层有限制，但易于设置)
- **PlanetScale** (MySQL兼容)
- **Railway** (PostgreSQL支持)
- **Heroku Postgres** (付费)

### 2. 环境变量配置
在Vercel控制台中设置以下环境变量：

```
DB_HOST=your-database-host
DB_PORT=5432
DB_NAME=your-database-name
DB_USER=your-database-user
DB_PASSWORD=your-database-password
JWT_SECRET=your-secret-key-here-admin-system
NODE_ENV=production
CORS_ORIGIN=https://your-vercel-domain.vercel.app
SESSION_TIMEOUT=24h
```

## 部署步骤

### 1. 推送代码到GitHub
```bash
git add .
git commit -m "准备Vercel部署"
git push origin main
```

### 2. 连接Vercel
1. 访问 [vercel.com](https://vercel.com)
2. 使用GitHub账号登录
3. 导入您的GitHub仓库
4. 选择框架预设：`Vite`

### 3. 配置环境变量
在Vercel项目设置中添加所有必要的环境变量

### 4. 部署
Vercel会自动部署您的项目

## 数据库迁移

### 使用Supabase（推荐）
1. 注册 [Supabase](https://supabase.com)
2. 创建新项目
3. 在SQL编辑器中运行 `full_database_backup.sql`
4. 获取连接信息并更新Vercel环境变量

### 使用Railway
1. 注册 [Railway](https://railway.app)
2. 创建PostgreSQL数据库
3. 导入您的数据库备份
4. 获取连接信息

## 注意事项

1. **文件上传**: Vercel的Serverless函数有限制，大文件上传可能需要使用云存储服务
2. **数据库连接**: 确保数据库支持SSL连接
3. **冷启动**: Serverless函数可能有冷启动延迟
4. **函数超时**: Vercel免费版函数执行时间限制为10秒

## 测试部署

部署完成后：
1. 访问您的Vercel域名
2. 测试登录功能：admin@example.com / admin123
3. 检查API健康状况：`https://your-domain.vercel.app/api/health`

## 故障排除

### 常见问题：
1. **数据库连接失败**: 检查环境变量和数据库防火墙设置
2. **API调用失败**: 确认CORS_ORIGIN设置正确
3. **登录问题**: 验证JWT_SECRET是否设置

### 查看日志：
在Vercel控制台的"Functions"标签页可以查看函数执行日志 