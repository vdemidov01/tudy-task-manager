<script setup>
import { reactive, watch } from 'vue'
const props = defineProps({ task: Object })
const emit = defineEmits(['save', 'cancel'])
const blank = () => ({ title: '', description: '', subject: '', priority: 'Средний', dueDate: '', status: 'Новое' })
const form = reactive(blank())
const errors = reactive({})
watch(() => props.task, (task) => {
  Object.assign(form, blank(), task || {})
  Object.keys(errors).forEach(k => delete errors[k])
}, { immediate: true })
function submit() {
  Object.keys(errors).forEach(k => delete errors[k])
  if (!form.title.trim()) errors.title = 'Введите название задания'
  if (!form.subject.trim()) errors.subject = 'Укажите дисциплину'
  if (!form.dueDate) errors.dueDate = 'Выберите срок выполнения'
  if (Object.keys(errors).length) return
  emit('save', { ...form, title: form.title.trim(), subject: form.subject.trim(), description: form.description.trim() })
}
</script>

<template>
  <form class="task-form" @submit.prevent="submit" novalidate>
    <div class="form-heading"><div><p class="eyebrow">ПЛАНИРОВАНИЕ</p><h2>{{ task ? 'Редактировать задание' : 'Новое задание' }}</h2></div><button type="button" class="close-button" aria-label="Закрыть" @click="$emit('cancel')">×</button></div>
    <label>Название задания <span class="required">*</span><input v-model="form.title" placeholder="Например, подготовить презентацию" /><small v-if="errors.title" class="error-text">{{ errors.title }}</small></label>
    <label>Описание<textarea v-model="form.description" rows="3" placeholder="Дополнительная информация..."></textarea></label>
    <div class="form-row">
      <label>Дисциплина <span class="required">*</span><input v-model="form.subject" placeholder="Например, Веб-разработка" /><small v-if="errors.subject" class="error-text">{{ errors.subject }}</small></label>
      <label>Срок выполнения <span class="required">*</span><input v-model="form.dueDate" type="date" /><small v-if="errors.dueDate" class="error-text">{{ errors.dueDate }}</small></label>
    </div>
    <div class="form-row">
      <label>Приоритет<select v-model="form.priority"><option>Низкий</option><option>Средний</option><option>Высокий</option></select></label>
      <label>Статус<select v-model="form.status"><option>Новое</option><option>В работе</option><option>Выполнено</option></select></label>
    </div>
    <div class="form-buttons"><button type="button" class="button secondary" @click="$emit('cancel')">Отмена</button><button class="button primary" type="submit">Сохранить задание</button></div>
  </form>
</template>