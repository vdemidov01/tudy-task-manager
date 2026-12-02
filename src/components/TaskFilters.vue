<script setup>
import { computed } from 'vue'
const props = defineProps({ modelValue: Object, tasks: Array })
const emit = defineEmits(['update:modelValue'])
const subjects = computed(() => [...new Set(props.tasks.map(t => t.subject).filter(Boolean))].sort())
function set(key, value) { emit('update:modelValue', { ...props.modelValue, [key]: value }) }
</script>

<template>
  <section class="filters panel">
    <label class="search-field"><span>⌕</span><input :value="modelValue.search" placeholder="Поиск по названию..." @input="set('search', $event.target.value)" /></label>
    <select :value="modelValue.subject" aria-label="Дисциплина" @change="set('subject', $event.target.value)">
      <option value="">Все дисциплины</option><option v-for="s in subjects" :key="s">{{ s }}</option>
    </select>
    <select :value="modelValue.priority" aria-label="Приоритет" @change="set('priority', $event.target.value)">
      <option value="">Любой приоритет</option><option>Низкий</option><option>Средний</option><option>Высокий</option>
    </select>
    <select :value="modelValue.status" aria-label="Статус" @change="set('status', $event.target.value)">
      <option value="">Все статусы</option><option>Новое</option><option>В работе</option><option>Выполнено</option>
    </select>
    <select :value="modelValue.sort" aria-label="Сортировка" @change="set('sort', $event.target.value)">
      <option value="asc">Сначала ближайшие</option><option value="desc">Сначала поздние</option>
    </select>
  </section>
</template>