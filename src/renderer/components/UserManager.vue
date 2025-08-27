<template>
  <div class="user-manager">
    <h2>用户管理系统</h2>
    
    <!-- 搜索栏 -->
    <div class="search-bar">
      <input 
        v-model="searchQuery" 
        @input="handleSearch"
        type="text" 
        placeholder="搜索用户姓名或邮箱..."
        class="search-input"
      />
    </div>

    <!-- 添加用户表单 -->
    <div class="add-user-form">
      <h3>添加新用户</h3>
      <div class="form-row">
        <input 
          v-model="newUser.name" 
          type="text" 
          placeholder="姓名"
          class="form-input"
        />
        <input 
          v-model="newUser.email" 
          type="email" 
          placeholder="邮箱"
          class="form-input"
        />
        <input 
          v-model.number="newUser.age" 
          type="number" 
          placeholder="年龄"
          class="form-input"
        />
        <button @click="addUser" class="btn btn-primary">添加用户</button>
      </div>
    </div>

    <!-- 用户列表 -->
    <div class="user-list">
      <h3>用户列表</h3>
      <div v-if="loading" class="loading">加载中...</div>
      <div v-else-if="users.length === 0" class="no-data">暂无用户数据</div>
      <div v-else class="user-table">
        <div class="table-header">
          <div class="table-cell">ID</div>
          <div class="table-cell">姓名</div>
          <div class="table-cell">邮箱</div>
          <div class="table-cell">年龄</div>
          <div class="table-cell">创建时间</div>
          <div class="table-cell">操作</div>
        </div>
        <div 
          v-for="user in users" 
          :key="user.id" 
          class="table-row"
        >
          <div class="table-cell">{{ user.id }}</div>
          <div class="table-cell">
            <span v-if="!user.editing">{{ user.name }}</span>
            <input 
              v-else 
              v-model="user.editName" 
              type="text" 
              class="edit-input"
            />
          </div>
          <div class="table-cell">
            <span v-if="!user.editing">{{ user.email }}</span>
            <input 
              v-else 
              v-model="user.editEmail" 
              type="email" 
              class="edit-input"
            />
          </div>
          <div class="table-cell">
            <span v-if="!user.editing">{{ user.age }}</span>
            <input 
              v-else 
              v-model.number="user.editAge" 
              type="number" 
              class="edit-input"
            />
          </div>
          <div class="table-cell">{{ formatDate(user.created_at) }}</div>
          <div class="table-cell">
            <div v-if="!user.editing" class="action-buttons">
              <button @click="startEdit(user)" class="btn btn-small btn-edit">编辑</button>
              <button @click="deleteUser(user.id!)" class="btn btn-small btn-delete">删除</button>
            </div>
            <div v-else class="action-buttons">
              <button @click="saveEdit(user)" class="btn btn-small btn-save">保存</button>
              <button @click="cancelEdit(user)" class="btn btn-small btn-cancel">取消</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, reactive } from 'vue';

interface User {
  id?: number;
  name: string;
  email: string;
  age: number;
  created_at?: string;
  editing?: boolean;
  editName?: string;
  editEmail?: string;
  editAge?: number;
}

const users = ref<User[]>([]);
const loading = ref(false);
const searchQuery = ref('');

const newUser = reactive({
  name: '',
  email: '',
  age: 0
});

// 获取所有用户
const loadUsers = async () => {
  loading.value = true;
  try {
    const result = await (window as any).electronAPI.database.getAllUsers();
    users.value = result.map((user: User) => ({
      ...user,
      editing: false,
      editName: user.name,
      editEmail: user.email,
      editAge: user.age
    }));
  } catch (error) {
    console.error('Failed to load users:', error);
  } finally {
    loading.value = false;
  }
};

// 添加用户
const addUser = async () => {
  if (!newUser.name || !newUser.email || newUser.age <= 0) {
    alert('请填写完整的用户信息');
    return;
  }

  try {
    const result = await (window as any).electronAPI.database.addUser({
      name: newUser.name,
      email: newUser.email,
      age: newUser.age
    });

    if (result) {
      // 清空表单
      newUser.name = '';
      newUser.email = '';
      newUser.age = 0;
      
      // 重新加载用户列表
      await loadUsers();
      alert('用户添加成功！');
    } else {
      alert('用户添加失败！');
    }
  } catch (error) {
    console.error('Failed to add user:', error);
    alert('用户添加失败！');
  }
};

// 开始编辑
const startEdit = (user: User) => {
  user.editing = true;
  user.editName = user.name;
  user.editEmail = user.email;
  user.editAge = user.age;
};

// 保存编辑
const saveEdit = async (user: User) => {
  if (!user.editName || !user.editEmail || !user.editAge || user.editAge <= 0) {
    alert('请填写完整的用户信息');
    return;
  }

  try {
    const success = await (window as any).electronAPI.database.updateUser(user.id!, {
      name: user.editName,
      email: user.editEmail,
      age: user.editAge
    });

    if (success) {
      user.name = user.editName;
      user.email = user.editEmail;
      user.age = user.editAge;
      user.editing = false;
      alert('用户信息更新成功！');
    } else {
      alert('用户信息更新失败！');
    }
  } catch (error) {
    console.error('Failed to update user:', error);
    alert('用户信息更新失败！');
  }
};

// 取消编辑
const cancelEdit = (user: User) => {
  user.editing = false;
};

// 删除用户
const deleteUser = async (id: number) => {
  if (!confirm('确定要删除这个用户吗？')) {
    return;
  }

  try {
    const success = await (window as any).electronAPI.database.deleteUser(id);
    if (success) {
      await loadUsers();
      alert('用户删除成功！');
    } else {
      alert('用户删除失败！');
    }
  } catch (error) {
    console.error('Failed to delete user:', error);
    alert('用户删除失败！');
  }
};

// 搜索用户
const handleSearch = async () => {
  if (searchQuery.value.trim() === '') {
    await loadUsers();
    return;
  }

  try {
    const result = await (window as any).electronAPI.database.searchUsers(searchQuery.value);
    users.value = result.map((user: User) => ({
      ...user,
      editing: false,
      editName: user.name,
      editEmail: user.email,
      editAge: user.age
    }));
  } catch (error) {
    console.error('Failed to search users:', error);
  }
};

// 格式化日期
const formatDate = (dateString?: string) => {
  if (!dateString) return '';
  return new Date(dateString).toLocaleString('zh-CN');
};

// 组件挂载时加载用户数据
onMounted(() => {
  loadUsers();
});
</script>

<style scoped>
.user-manager {
  padding: 20px;
  max-width: 1200px;
  margin: 0 auto;
}

h2 {
  text-align: center;
  color: #333;
  margin-bottom: 30px;
}

.search-bar {
  margin-bottom: 20px;
}

.search-input {
  width: 100%;
  padding: 12px;
  border: 1px solid #ddd;
  border-radius: 6px;
  font-size: 16px;
}

.add-user-form {
  background: #f8f9fa;
  padding: 20px;
  border-radius: 8px;
  margin-bottom: 30px;
}

.add-user-form h3 {
  margin-top: 0;
  color: #495057;
}

.form-row {
  display: flex;
  gap: 15px;
  align-items: center;
  flex-wrap: wrap;
}

.form-input {
  flex: 1;
  min-width: 150px;
  padding: 10px;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 14px;
}

.btn {
  padding: 10px 20px;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;
  transition: background-color 0.2s;
}

.btn-primary {
  background-color: #007bff;
  color: white;
}

.btn-primary:hover {
  background-color: #0056b3;
}

.btn-small {
  padding: 6px 12px;
  font-size: 12px;
  margin-right: 5px;
}

.btn-edit {
  background-color: #ffc107;
  color: #212529;
}

.btn-edit:hover {
  background-color: #e0a800;
}

.btn-save {
  background-color: #28a745;
  color: white;
}

.btn-save:hover {
  background-color: #1e7e34;
}

.btn-delete {
  background-color: #dc3545;
  color: white;
}

.btn-delete:hover {
  background-color: #c82333;
}

.btn-cancel {
  background-color: #6c757d;
  color: white;
}

.btn-cancel:hover {
  background-color: #545b62;
}

.user-list h3 {
  color: #495057;
  margin-bottom: 20px;
}

.loading, .no-data {
  text-align: center;
  padding: 40px;
  color: #6c757d;
  font-size: 16px;
}

.user-table {
  border: 1px solid #dee2e6;
  border-radius: 6px;
  overflow: hidden;
}

.table-header {
  display: grid;
  grid-template-columns: 80px 1fr 1fr 100px 180px 120px;
  background-color: #f8f9fa;
  font-weight: bold;
  color: #495057;
}

.table-row {
  display: grid;
  grid-template-columns: 80px 1fr 1fr 100px 180px 120px;
  border-top: 1px solid #dee2e6;
}

.table-row:nth-child(even) {
  background-color: #f8f9fa;
}

.table-cell {
  padding: 12px;
  display: flex;
  align-items: center;
  border-right: 1px solid #dee2e6;
}

.table-cell:last-child {
  border-right: none;
}

.edit-input {
  width: 100%;
  padding: 6px;
  border: 1px solid #ddd;
  border-radius: 3px;
  font-size: 14px;
}

.action-buttons {
  display: flex;
  gap: 5px;
}
</style> 