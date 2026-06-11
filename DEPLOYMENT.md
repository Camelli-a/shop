# 项目部署指南

## 项目概述
这是一个React + Express的电商管理系统，包含：
- React前端 (Vite构建)
- Express后端API服务器
- 本地JSON数据库

## 本地测试步骤

1. **安装依赖**
```bash
npm install
```

2. **启动开发服务器**
```bash
npm run dev        # 启动前端开发服务器
npm run server     # 启动后端API服务器
```

3. **构建生产版本**
```bash
npm run build      # 构建前端
```

## 部署到云平台

### 选项1：Render.com（推荐新手）
Render可以同时部署前后端：

1. **在Render上创建账户**
2. **创建Web Service**（后端）
   - 连接你的GitHub仓库
   - 选择Node.js环境
   - Build Command: `npm install`
   - Start Command: `npm run server`
   - 环境变量：`PORT=10000`

3. **创建Static Site**（前端）
   - 选择静态网站
   - Build Command: `npm run build`
   - Publish Directory: `dist`
   - 环境变量：`VITE_API_URL=你的后端URL`

### 选项2：Railway.app
Railway也支持全栈部署：

1. **在Railway上创建账户**
2. **新建项目**，从GitHub导入
3. **添加两个服务**：
   - 前端：设置启动命令为`npm run build`
   - 后端：设置启动命令为`npm run server`

### 选项3：Vercel（仅前端）+ Railway/Render（后端）
1. **前端部署到Vercel**
   - 导入GitHub仓库
   - 框架预设：Vite
   - 构建命令：`npm run build`
   - 环境变量：`VITE_API_URL=你的后端地址`

2. **后端部署到Railway/Render**
   - 如上述配置

## 需要修改的配置

### 1. 环境变量
创建`.env`文件：
```env
VITE_API_URL=https://你的后端域名或IP:端口
```

### 2. 后端服务器配置
修改`server/server.js`：
```javascript
// 添加CORS配置，允许前端域名
app.use(cors({
  origin: ['https://你的前端域名', 'http://localhost:5173'],
  credentials: true
}));
```

### 3. 数据库考虑
当前使用JSON文件存储数据，生产环境建议：
- **MongoDB Atlas**（免费）
- **Railway PostgreSQL**（免费套餐）
- **Supabase**（免费）

## 部署检查清单

- [ ] 代码已提交到GitHub
- [ ] 所有环境变量已配置
- [ ] CORS配置已更新
- [ ] 前端构建成功
- [ ] 后端启动成功
- [ ] 域名解析正确（如使用自定义域名）
- [ ] SSL证书已配置（HTTPS）

## 常见问题

### 1. CORS错误
确保后端CORS配置允许前端域名访问。

### 2. 环境变量不生效
在部署平台的环境变量设置中确认变量名正确。

### 3. 静态文件404
确保前端构建的`dist`目录正确部署。

### 4. 数据库写入失败
生产环境考虑使用真正的数据库服务。

## 推荐部署流程

1. **先部署后端**：获取后端URL
2. **配置前端环境变量**：使用后端URL
3. **部署前端**：确保能连接到后端
4. **测试功能**：在线上环境测试所有功能
5. **配置域名**（可选）：绑定自定义域名

## 监控和维护

部署后需要：
1. **监控日志**：查看错误和访问情况
2. **定期备份**：数据库备份
3. **更新依赖**：定期运行`npm audit fix`
4. **性能监控**：使用平台提供的监控工具