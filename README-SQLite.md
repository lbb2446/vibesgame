# SQLite 数据库功能说明

这个项目已经集成了 SQLite 本地数据库功能，包含完整的增删查改操作。

## 功能特性

### 1. 数据库操作
- **创建用户表**: 自动创建包含 id、姓名、邮箱、年龄、创建时间的用户表
- **添加用户**: 支持添加新用户，包含姓名、邮箱、年龄验证
- **查询用户**: 支持获取所有用户和按条件搜索用户
- **更新用户**: 支持编辑现有用户信息
- **删除用户**: 支持删除指定用户

### 2. 用户界面
- **响应式设计**: 现代化的表格布局，支持编辑模式
- **实时搜索**: 支持按姓名或邮箱搜索用户
- **内联编辑**: 直接在表格中编辑用户信息
- **数据验证**: 前端和后端双重数据验证

## 技术架构

### 主进程 (Main Process)
- `src/main/database.ts`: SQLite 数据库管理模块
- `src/main/main.ts`: 主进程入口，集成数据库初始化和 IPC 通信

### 渲染进程 (Renderer Process)
- `src/renderer/components/UserManager.vue`: 用户管理界面组件
- `src/renderer/App.vue`: 主应用组件

### 通信层
- `src/main/preload.ts`: 预加载脚本，暴露安全的 API 接口
- IPC 通信: 主进程和渲染进程之间的安全通信

## 数据库表结构

```sql
CREATE TABLE users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  email TEXT UNIQUE NOT NULL,
  age INTEGER NOT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
```

## 使用方法

### 1. 安装依赖
```bash
npm install
```

### 2. 开发模式运行
```bash
npm run dev
```

### 3. 构建应用
```bash
npm run build
```

## API 接口

### 获取所有用户
```typescript
const users = await window.electronAPI.database.getAllUsers();
```

### 添加用户
```typescript
const newUser = await window.electronAPI.database.addUser({
  name: '张三',
  email: 'zhangsan@example.com',
  age: 25
});
```

### 更新用户
```typescript
const success = await window.electronAPI.database.updateUser(1, {
  name: '李四',
  age: 30
});
```

### 删除用户
```typescript
const success = await window.electronAPI.database.deleteUser(1);
```

### 搜索用户
```typescript
const users = await window.electronAPI.database.searchUsers('张三');
```

## 注意事项

1. **数据库文件位置**: 数据库文件存储在应用的用户数据目录中
2. **数据安全**: 所有数据库操作都通过 IPC 通信，确保安全性
3. **错误处理**: 包含完整的错误处理和用户提示
4. **类型安全**: 使用 TypeScript 确保类型安全

## 扩展建议

1. **数据导出**: 可以添加 CSV/Excel 导出功能
2. **数据备份**: 可以添加数据库备份和恢复功能
3. **用户权限**: 可以添加用户角色和权限管理
4. **数据统计**: 可以添加用户数据统计和分析功能 