<script setup lang="ts">
import { ref, reactive, computed, onMounted } from 'vue';
import type { Character, Profession } from '../typings/electron';

const loading = ref(false);
const search = ref('');
const characters = ref<Character[]>([]);

const emptyForm: Omit<Character, 'id' | 'created_at'> = {
  name: '',
  level: 1,
  profession: '战士',
  hp: 100,
  mp: 50,
  minPhysicalAttack: 1,
  maxPhysicalAttack: 3,
  minMagicAttack: 0,
  maxMagicAttack: 0,
  minTaoismAttack: 0,
  maxTaoismAttack: 0,
  minPhysicalDefense: 0,
  maxPhysicalDefense: 1,
  minMagicDefense: 0,
  maxMagicDefense: 1,
  luck: 0,
  dodge: 0,
  accuracy: 0,
  attackSpeed: 0,
  resistFire: 0,
  resistElectric: 0,
  resistThunder: 0,
  resistHoly: 0,
  resistIce: 0,
  enhanceFire: 0,
  enhanceElectric: 0,
  enhanceThunder: 0,
  enhanceHoly: 0,
  enhanceIce: 0
};

const form = reactive<Omit<Character, 'id' | 'created_at'>>({ ...emptyForm });
const editingId = ref<number | null>(null);

const professions: Profession[] = ['战士', '道士', '法师'];

const filtered = computed(() => {
  if (!search.value) return characters.value;
  const q = search.value.toLowerCase();
  return characters.value.filter(c =>
    c.name.toLowerCase().includes(q) || c.profession.toLowerCase().includes(q)
  );
});

async function loadAll() {
  loading.value = true;
  try {
    characters.value = await window.electronAPI.game.getAllCharacters();
  } finally {
    loading.value = false;
  }
}

function resetForm() {
  Object.assign(form, emptyForm);
  editingId.value = null;
}

async function submit() {
  loading.value = true;
  try {
    if (editingId.value == null) {
      const created = await window.electronAPI.game.addCharacter({ ...form });
      if (created) characters.value.unshift(created);
    } else {
      const ok = await window.electronAPI.game.updateCharacter(editingId.value, { ...form });
      if (ok) {
        const idx = characters.value.findIndex(c => c.id === editingId.value);
        if (idx !== -1) characters.value[idx] = { ...characters.value[idx], ...form } as Character;
      }
    }
    resetForm();
  } finally {
    loading.value = false;
  }
}

function edit(c: Character) {
  editingId.value = c.id || null;
  Object.assign(form, {
    name: c.name,
    level: c.level,
    profession: c.profession,
    hp: c.hp,
    mp: c.mp,
    minPhysicalAttack: c.minPhysicalAttack,
    maxPhysicalAttack: c.maxPhysicalAttack,
    minMagicAttack: c.minMagicAttack,
    maxMagicAttack: c.maxMagicAttack,
    minTaoismAttack: c.minTaoismAttack,
    maxTaoismAttack: c.maxTaoismAttack,
    minPhysicalDefense: c.minPhysicalDefense,
    maxPhysicalDefense: c.maxPhysicalDefense,
    minMagicDefense: c.minMagicDefense,
    maxMagicDefense: c.maxMagicDefense,
    luck: c.luck,
    dodge: c.dodge,
    accuracy: c.accuracy,
    attackSpeed: c.attackSpeed,
    resistFire: c.resistFire,
    resistElectric: c.resistElectric,
    resistThunder: c.resistThunder,
    resistHoly: c.resistHoly,
    resistIce: c.resistIce,
    enhanceFire: c.enhanceFire,
    enhanceElectric: c.enhanceElectric,
    enhanceThunder: c.enhanceThunder,
    enhanceHoly: c.enhanceHoly,
    enhanceIce: c.enhanceIce
  });
}

async function remove(id?: number) {
  if (!id) return;
  loading.value = true;
  try {
    const ok = await window.electronAPI.game.deleteCharacter(id);
    if (ok) characters.value = characters.value.filter(c => c.id !== id);
  } finally {
    loading.value = false;
  }
}

async function doSearch() {
  loading.value = true;
  try {
    if (!search.value) {
      await loadAll();
    } else {
      characters.value = await window.electronAPI.game.searchCharacters(search.value);
    }
  } finally {
    loading.value = false;
  }
}

onMounted(loadAll);
</script>

<template>
  <div style="padding: 16px;">
    <h2 style="margin-bottom: 12px;">人物管理</h2>

    <div style="margin-bottom: 12px; display: flex; gap: 8px;">
      <input v-model="search" placeholder="搜索名称/职业" style="flex: 1; padding: 8px;" />
      <button @click="doSearch" :disabled="loading" style="padding: 8px 12px;">搜索</button>
      <button @click="loadAll" :disabled="loading" style="padding: 8px 12px;">刷新</button>
    </div>

    <form @submit.prevent="submit" style="background: #fff; padding: 12px; border-radius: 6px; margin-bottom: 12px;">
      <div style="display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 8px;">
        <input v-model="form.name" placeholder="名称" required />
        <input v-model.number="form.level" type="number" min="1" placeholder="等级" />
        <select v-model="form.profession">
          <option v-for="p in professions" :key="p" :value="p">{{ p }}</option>
        </select>
        <input v-model.number="form.attackSpeed" type="number" placeholder="攻速" />

        <input v-model.number="form.hp" type="number" placeholder="生命值" />
        <input v-model.number="form.mp" type="number" placeholder="魔法值" />

        <input v-model.number="form.minPhysicalAttack" type="number" placeholder="最小攻击" />
        <input v-model.number="form.maxPhysicalAttack" type="number" placeholder="最大攻击" />

        <input v-model.number="form.minMagicAttack" type="number" placeholder="最小魔法力" />
        <input v-model.number="form.maxMagicAttack" type="number" placeholder="最大魔法力" />

        <input v-model.number="form.minTaoismAttack" type="number" placeholder="最小道术" />
        <input v-model.number="form.maxTaoismAttack" type="number" placeholder="最大道术" />

        <input v-model.number="form.minPhysicalDefense" type="number" placeholder="最小物防" />
        <input v-model.number="form.maxPhysicalDefense" type="number" placeholder="最大物防" />

        <input v-model.number="form.minMagicDefense" type="number" placeholder="最小魔防" />
        <input v-model.number="form.maxMagicDefense" type="number" placeholder="最大魔防" />

        <input v-model.number="form.luck" type="number" placeholder="幸运" />
        <input v-model.number="form.dodge" type="number" placeholder="回避" />
        <input v-model.number="form.accuracy" type="number" placeholder="命中" />

        <input v-model.number="form.resistFire" type="number" placeholder="火抗" />
        <input v-model.number="form.resistElectric" type="number" placeholder="电抗" />
        <input v-model.number="form.resistThunder" type="number" placeholder="雷抗" />
        <input v-model.number="form.resistHoly" type="number" placeholder="圣抗" />
        <input v-model.number="form.resistIce" type="number" placeholder="冰抗" />

        <input v-model.number="form.enhanceFire" type="number" placeholder="火强" />
        <input v-model.number="form.enhanceElectric" type="number" placeholder="电强" />
        <input v-model.number="form.enhanceThunder" type="number" placeholder="雷强" />
        <input v-model.number="form.enhanceHoly" type="number" placeholder="圣强" />
        <input v-model.number="form.enhanceIce" type="number" placeholder="冰强" />
      </div>
      <div style="margin-top: 10px; display: flex; gap: 8px;">
        <button type="submit" :disabled="loading" style="padding: 8px 12px;">
          {{ editingId == null ? '新增' : '保存' }}
        </button>
        <button type="button" @click="resetForm" :disabled="loading" style="padding: 8px 12px;">重置</button>
      </div>
    </form>

    <div style="background: #fff; border-radius: 6px; overflow: hidden;">
      <table style="width: 100%; border-collapse: collapse;">
        <thead style="background: #fafafa;">
          <tr>
            <th style="text-align: left; padding: 8px;">ID</th>
            <th style="text-align: left; padding: 8px;">名称</th>
            <th style="text-align: left; padding: 8px;">等级</th>
            <th style="text-align: left; padding: 8px;">职业</th>
            <th style="text-align: left; padding: 8px;">生命/魔法</th>
            <th style="text-align: left; padding: 8px;">攻防</th>
            <th style="text-align: left; padding: 8px;">操作</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="c in filtered" :key="c.id" style="border-top: 1px solid #eee;">
            <td style="padding: 8px;">{{ c.id }}</td>
            <td style="padding: 8px;">{{ c.name }}</td>
            <td style="padding: 8px;">{{ c.level }}</td>
            <td style="padding: 8px;">{{ c.profession }}</td>
            <td style="padding: 8px;">{{ c.hp }}/{{ c.mp }}</td>
            <td style="padding: 8px;">
              物攻 {{ c.minPhysicalAttack }}-{{ c.maxPhysicalAttack }}，物防 {{ c.minPhysicalDefense }}-{{ c.maxPhysicalDefense }}
            </td>
            <td style="padding: 8px; display: flex; gap: 6px;">
              <button @click="edit(c)" :disabled="loading">编辑</button>
              <button @click="remove(c.id)" :disabled="loading">删除</button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<style scoped>
button {
  cursor: pointer;
}
input, select {
  padding: 6px 8px;
}
</style>
