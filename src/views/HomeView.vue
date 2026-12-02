<script setup>
import { computed } from 'vue'
import { useTasksStore } from '../stores/tasks'
import TaskStatistics from '../components/TaskStatistics.vue'
import TaskCard from '../components/TaskCard.vue'
const store = useTasksStore()
const upcoming = computed(() => [...store.tasks].filter(t => t.status !== 'Выполнено').sort((a,b) => a.dueDate.localeCompare(b.dueDate)).slice(0, 3))
</script>

<template>
  <section class="welcome">
    <div><p class="eyebrow">ТВОЙ УЧЕБНЫЙ ПРОГРЕСС</p><h1>Учёба под контролем<span>.</span></h1><p>Планируй задания, следи за сроками и достигай своих целей.</p><RouterLink to="/tasks" class="button primary">Перейти к заданиям <span>→</span></RouterLink></div>
    <div class="welcome-art" aria-hidden="true"><div class="art-circle">✓</div><div class="art-note">План на сегодня<br><strong>Всё получится!</strong></div></div>
  </section>
  <TaskStatistics :total="store.total" :completed="store.completed" :remaining="store.remaining" />
  <section class="section-heading"><div><p class="eyebrow">НЕ ЗАБУДЬ ВЫПОЛНИТЬ</p><h2>Ближайшие задания</h2></div><RouterLink to="/tasks" class="text-link">Все задания →</RouterLink></section>
  <div v-if="upcoming.length" class="task-list"><TaskCard v-for="task in upcoming" :key="task.id" :task="task" @status="store.setStatus" @delete="store.deleteTask" /></div>
  <div v-else class="empty-state panel"><div class="empty-icon">✓</div><h3>Все задания выполнены!</h3><p>Отличная работа. Можно немного отдохнуть.</p></div>
</template>