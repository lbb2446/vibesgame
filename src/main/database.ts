// 暂时禁用 SQLite，使用内存存储来测试界面
// import Database from 'better-sqlite3';
import path from 'path';
import { app } from 'electron';

export interface User {
  id?: number;
  name: string;
  email: string;
  age: number;
  created_at?: string;
}

class DatabaseManager {
  private users: User[] = [];
  private nextId: number = 1;

  constructor() {
    // 暂时使用内存存储
    console.log('Using in-memory storage for testing');
  }

  // 初始化数据库
  init(): void {
    try {
      // 添加一些测试数据
      this.users = [
        {
          id: 1,
          name: '张三',
          email: 'zhangsan@example.com',
          age: 25,
          created_at: new Date().toISOString()
        },
        {
          id: 2,
          name: '李四',
          email: 'lisi@example.com',
          age: 30,
          created_at: new Date().toISOString()
        }
      ];
      this.nextId = 3;
      console.log('In-memory database initialized with test data');
    } catch (error) {
      console.error('Failed to initialize database:', error);
    }
  }

  // 添加用户
  addUser(user: Omit<User, 'id' | 'created_at'>): User | null {
    try {
      const newUser: User = {
        id: this.nextId++,
        name: user.name,
        email: user.email,
        age: user.age,
        created_at: new Date().toISOString()
      };
      
      this.users.push(newUser);
      console.log('User added:', newUser);
      return newUser;
    } catch (error) {
      console.error('Failed to add user:', error);
      return null;
    }
  }

  // 获取所有用户
  getAllUsers(): User[] {
    try {
      return [...this.users].sort((a, b) => (b.id || 0) - (a.id || 0));
    } catch (error) {
      console.error('Failed to get users:', error);
      return [];
    }
  }

  // 根据ID获取用户
  getUserById(id: number): User | null {
    try {
      return this.users.find(user => user.id === id) || null;
    } catch (error) {
      console.error('Failed to get user by id:', error);
      return null;
    }
  }

  // 更新用户
  updateUser(id: number, user: Partial<Omit<User, 'id' | 'created_at'>>): boolean {
    try {
      const index = this.users.findIndex(u => u.id === id);
      if (index === -1) return false;

      if (user.name !== undefined) this.users[index].name = user.name;
      if (user.email !== undefined) this.users[index].email = user.email;
      if (user.age !== undefined) this.users[index].age = user.age;

      console.log('User updated:', this.users[index]);
      return true;
    } catch (error) {
      console.error('Failed to update user:', error);
      return false;
    }
  }

  // 删除用户
  deleteUser(id: number): boolean {
    try {
      const index = this.users.findIndex(u => u.id === id);
      if (index === -1) return false;

      const deletedUser = this.users.splice(index, 1)[0];
      console.log('User deleted:', deletedUser);
      return true;
    } catch (error) {
      console.error('Failed to delete user:', error);
      return false;
    }
  }

  // 搜索用户
  searchUsers(query: string): User[] {
    try {
      const searchPattern = query.toLowerCase();
      return this.users.filter(user => 
        user.name.toLowerCase().includes(searchPattern) || 
        user.email.toLowerCase().includes(searchPattern)
      ).sort((a, b) => (b.id || 0) - (a.id || 0));
    } catch (error) {
      console.error('Failed to search users:', error);
      return [];
    }
  }

  // 关闭数据库连接
  close(): void {
    // 内存存储不需要关闭
    console.log('In-memory database closed');
  }
}

export const databaseManager = new DatabaseManager(); 