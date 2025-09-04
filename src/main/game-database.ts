// 角色（人物）数据的内存存储实现（与 src/main/database.ts 风格一致）
// 后续如需切换到 SQLite，仅需将内部存储替换为 DB 语句，保持对外 API 不变

export type Profession = '战士' | '道士' | '法师';

export interface Character {
  id?: number;
  name: string; // 名称
  level: number; // 等级
  profession: Profession; // 职业

  hp: number; // 生命值
  mp: number; // 魔法值

  minPhysicalAttack: number; // 最小攻击
  maxPhysicalAttack: number; // 最大攻击

  minMagicAttack: number; // 最小魔法力
  maxMagicAttack: number; // 最大魔法力

  minTaoismAttack: number; // 最小道术值
  maxTaoismAttack: number; // 最大道术值

  minPhysicalDefense: number; // 最小物理防御
  maxPhysicalDefense: number; // 最大物理防御

  minMagicDefense: number; // 最小魔法防御
  maxMagicDefense: number; // 最大魔法防御

  luck: number; // 幸运值
  dodge: number; // 回避值
  accuracy: number; // 命中率
  attackSpeed: number; // 攻击速度

  // 抗性与增强（火、电、雷、圣、冰）
  resistFire: number;
  resistElectric: number;
  resistThunder: number; // 部分语境下“雷”可与电同义，这里区分以满足字段要求
  resistHoly: number;
  resistIce: number;

  enhanceFire: number;
  enhanceElectric: number;
  enhanceThunder: number;
  enhanceHoly: number;
  enhanceIce: number;

  created_at?: string;
}

class GameDatabaseManager {
  private characters: Character[] = [];
  private nextId: number = 1;

  constructor() {
    // 暂时使用内存存储
    console.log('Using in-memory storage for characters (testing)');
  }

  init(): void {
    // 可在此处插入一些示例角色数据（保持为空以便界面从0开始）
    this.characters = [];
    this.nextId = 1;
  }

  addCharacter(character: Omit<Character, 'id' | 'created_at'>): Character | null {
    try {
      const now = new Date().toISOString();
      const newCharacter: Character = {
        id: this.nextId++,
        created_at: now,
        ...character
      };
      this.characters.push(newCharacter);
      return newCharacter;
    } catch (error) {
      console.error('Failed to add character:', error);
      return null;
    }
  }

  getAllCharacters(): Character[] {
    try {
      return [...this.characters].sort((a, b) => (b.id || 0) - (a.id || 0));
    } catch (error) {
      console.error('Failed to get characters:', error);
      return [];
    }
  }

  getCharacterById(id: number): Character | null {
    try {
      return this.characters.find(c => c.id === id) || null;
    } catch (error) {
      console.error('Failed to get character by id:', error);
      return null;
    }
  }

  updateCharacter(id: number, updates: Partial<Omit<Character, 'id' | 'created_at'>>): boolean {
    try {
      const index = this.characters.findIndex(c => c.id === id);
      if (index === -1) return false;

      const target = this.characters[index];
      this.characters[index] = { ...target, ...updates };
      return true;
    } catch (error) {
      console.error('Failed to update character:', error);
      return false;
    }
  }

  deleteCharacter(id: number): boolean {
    try {
      const index = this.characters.findIndex(c => c.id === id);
      if (index === -1) return false;
      this.characters.splice(index, 1);
      return true;
    } catch (error) {
      console.error('Failed to delete character:', error);
      return false;
    }
  }

  searchCharacters(query: string): Character[] {
    try {
      const q = query.toLowerCase();
      return this.characters
        .filter(c =>
          c.name.toLowerCase().includes(q) ||
          c.profession.toLowerCase().includes(q)
        )
        .sort((a, b) => (b.id || 0) - (a.id || 0));
    } catch (error) {
      console.error('Failed to search characters:', error);
      return [];
    }
  }

  close(): void {
    console.log('In-memory character storage closed');
  }
}

export const gameDatabaseManager = new GameDatabaseManager();
