<script setup>
import AppHeader from './components/AppHeader.vue'
import ToastMessage from './components/ToastMessage.vue'
</script>

<template>
  <div class="app-shell">
    <AppHeader />
    <main class="page-wrap">
      <RouterView />
    </main>
    <ToastMessage />
    <footer class="footer">Учебные задачи · Личный планировщик студента</footer>
  </div>
</template>