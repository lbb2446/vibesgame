import {contextBridge, ipcRenderer} from 'electron';

export interface User {
  id?: number;
  name: string;
  email: string;
  age: number;
  created_at?: string;
}

export type Profession = '战士' | '道士' | '法师';

export interface Character {
  id?: number;
  name: string;
  level: number;
  profession: Profession;
  hp: number;
  mp: number;
  minPhysicalAttack: number;
  maxPhysicalAttack: number;
  minMagicAttack: number;
  maxMagicAttack: number;
  minTaoismAttack: number;
  maxTaoismAttack: number;
  minPhysicalDefense: number;
  maxPhysicalDefense: number;
  minMagicDefense: number;
  maxMagicDefense: number;
  luck: number;
  dodge: number;
  accuracy: number;
  attackSpeed: number;
  resistFire: number;
  resistElectric: number;
  resistThunder: number;
  resistHoly: number;
  resistIce: number;
  enhanceFire: number;
  enhanceElectric: number;
  enhanceThunder: number;
  enhanceHoly: number;
  enhanceIce: number;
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
  },

  // 角色数据操作API
  game: {
    getAllCharacters: () => ipcRenderer.invoke('game:getAllCharacters'),
    addCharacter: (character: Omit<Character, 'id' | 'created_at'>) => ipcRenderer.invoke('game:addCharacter', character),
    updateCharacter: (id: number, updates: Partial<Omit<Character, 'id' | 'created_at'>>) => ipcRenderer.invoke('game:updateCharacter', id, updates),
    deleteCharacter: (id: number) => ipcRenderer.invoke('game:deleteCharacter', id),
    searchCharacters: (query: string) => ipcRenderer.invoke('game:searchCharacters', query),
  }
})
