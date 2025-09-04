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

/**
 * Should match main/preload.ts for typescript support in renderer
 */
export default interface ElectronApi {
  sendMessage: (message: string) => void;
  database: {
    getAllUsers: () => Promise<User[]>;
    addUser: (user: Omit<User, 'id' | 'created_at'>) => Promise<User | null>;
    updateUser: (id: number, user: Partial<Omit<User, 'id' | 'created_at'>>) => Promise<boolean>;
    deleteUser: (id: number) => Promise<boolean>;
    searchUsers: (query: string) => Promise<User[]>;
  };
  game: {
    getAllCharacters: () => Promise<Character[]>;
    addCharacter: (character: Omit<Character, 'id' | 'created_at'>) => Promise<Character | null>;
    updateCharacter: (id: number, updates: Partial<Omit<Character, 'id' | 'created_at'>>) => Promise<boolean>;
    deleteCharacter: (id: number) => Promise<boolean>;
    searchCharacters: (query: string) => Promise<Character[]>;
  };
}

declare global {
  interface Window {
    electronAPI: ElectronApi,
  }
}
