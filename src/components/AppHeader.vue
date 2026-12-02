<template>
  <header class="topbar">
    <RouterLink to="/" class="brand"><span class="brand-mark">✓</span><span>Study<span class="brand-accent">План</span></span></RouterLink>
    <nav aria-label="Основная навигация">
      <RouterLink to="/">Обзор</RouterLink>
      <RouterLink to="/tasks">Все задания</RouterLink>
    </nav>
    <RouterLink class="new-task-link" to="/tasks?new=1">＋ Новое задание</RouterLink>
  </header>
</template>