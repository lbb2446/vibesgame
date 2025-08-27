import {contextBridge, ipcRenderer} from 'electron';

export interface User {
  id?: number;
  name: string;
  email: string;
  age: number;
  created_at?: string;
}

contextBridge.exposeInMainWorld('electronAPI', {
  sendMessage: (message: string) => ipcRenderer.send('message', message),
  
  // 数据库操作API
  database: {
    getAllUsers: () => ipcRenderer.invoke('db:getAllUsers'),
    addUser: (user: Omit<User, 'id' | 'created_at'>) => ipcRenderer.invoke('db:addUser', user),
    updateUser: (id: number, user: Partial<Omit<User, 'id' | 'created_at'>>) => ipcRenderer.invoke('db:updateUser', id, user),
    deleteUser: (id: number) => ipcRenderer.invoke('db:deleteUser', id),
    searchUsers: (query: string) => ipcRenderer.invoke('db:searchUsers', query),
  }
})
