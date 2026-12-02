<script setup>
defineProps({ task: Object })
defineEmits(['edit', 'delete', 'status'])
const statusClass = (status) => status === 'Выполнено' ? 'done' : status === 'В работе' ? 'progress' : 'new'
const priorityClass = (priority) => priority === 'Высокий' ? 'high' : priority === 'Средний' ? 'medium' : 'low'
</script>

<template>
  <article class="task-card">
    <div class="task-main">
      <div class="task-tags"><span class="tag subject-tag">{{ task.subject }}</span><span class="tag" :class="priorityClass(task.priority)">{{ task.priority }} приоритет</span></div>
      <h3>{{ task.title }}</h3>
      <p class="task-description">{{ task.description || 'Описание не добавлено.' }}</p>
      <div class="task-meta"><span>▣ {{ new Date(task.dueDate + 'T00:00:00').toLocaleDateString('ru-RU') }}</span><span class="status-dot" :class="statusClass(task.status)">● {{ task.status }}</span></div>
    </div>
    <div class="task-actions">
      <label class="status-select-label"><span class="sr-only">Изменить статус</span><select :value="task.status" @change="$emit('status', task.id, $event.target.value)"><option>Новое</option><option>В работе</option><option>Выполнено</option></select></label>
      <button class="icon-button" aria-label="Редактировать задание" @click="$emit('edit', task)">✎</button>
      <button class="icon-button danger" aria-label="Удалить задание" @click="$emit('delete', task.id)">×</button>
    </div>
  </article>
</template>