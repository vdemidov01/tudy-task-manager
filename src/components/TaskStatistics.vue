<script setup>
defineProps({ total: Number, completed: Number, remaining: Number })
</script>

<template>
  <section class="stats-grid" aria-label="Статистика заданий">
    <article class="stat-card"><span class="stat-icon purple">▤</span><div><p>Всего заданий</p><strong>{{ total }}</strong></div></article>
    <article class="stat-card"><span class="stat-icon green">✓</span><div><p>Выполнено</p><strong>{{ completed }}</strong></div></article>
    <article class="stat-card"><span class="stat-icon orange">◷</span><div><p>Осталось</p><strong>{{ remaining }}</strong></div></article>
  </section>
</template>