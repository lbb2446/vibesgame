<script setup lang="ts">
import UserManager from './components/UserManager.vue';
import GameManager from './components/GameManager.vue';

// 发送消息到主进程
window.electronAPI.sendMessage('Hello from App.vue!');
</script>

<template>
  <div id="app">
    <UserManager />
    <GameManager />
  </div>
</template>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen',
    'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue',
    sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  background-color: #f5f5f5;
}

#app {
  min-height: 100vh;
}
</style>
