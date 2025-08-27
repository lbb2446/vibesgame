export interface User {
  id?: number;
  name: string;
  email: string;
  age: number;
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
}

declare global {
  interface Window {
    electronAPI: ElectronApi,
  }
}
