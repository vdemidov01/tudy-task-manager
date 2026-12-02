<script setup>
import { computed, reactive, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useTasksStore } from '../stores/tasks'
import TaskCard from '../components/TaskCard.vue'
import TaskFilters from '../components/TaskFilters.vue'
import TaskForm from '../components/TaskForm.vue'

const store = useTasksStore()
const route = useRoute()
const router = useRouter()
const showForm = ref(false)
const editing = ref(null)
const filters = reactive({ search: '', subject: '', priority: '', status: '', sort: 'asc' })
const filteredTasks = computed(() => store.tasks.filter(t =>
  t.title.toLowerCase().includes(filters.search.toLowerCase()) &&
  (!filters.subject || t.subject === filters.subject) &&
  (!filters.priority || t.priority === filters.priority) &&
  (!filters.status || t.status === filters.status)
).sort((a,b) => filters.sort === 'asc' ? a.dueDate.localeCompare(b.dueDate) : b.dueDate.localeCompare(a.dueDate)))
watch(() => route.query.new, (value) => { if (value === '1') openNew() }, { immediate: true })
function openNew() { editing.value = null; showForm.value = true; if (route.query.new) router.replace({ query: {} }) }
function openEdit(task) { editing.value = { ...task }; showForm.value = true }
function save(data) {
  if (editing.value) store.updateTask(editing.value.id, data)
  else store.addTask(data)
  showForm.value = false
  editing.value = null
}
function remove(id) {
  if (confirm('Удалить это задание?')) store.deleteTask(id)
}
</script>

<template>
  <section class="page-title-row"><div><p class="eyebrow">ТВОЙ СПИСОК</p><h1>Учебные задания</h1><p>Все задачи и дедлайны в одном месте.</p></div><button class="button primary" @click="openNew">＋ Добавить задание</button></section>
  <TaskFilters v-model="filters" :tasks="store.tasks" />
  <div class="results-row"><strong>{{ filteredTasks.length }} {{ filteredTasks.length === 1 ? 'задание' : 'заданий' }}</strong><span>Список обновляется автоматически</span></div>
  <div v-if="filteredTasks.length" class="task-list">
    <TaskCard v-for="task in filteredTasks" :key="task.id" :task="task" @edit="openEdit" @delete="remove" @status="store.setStatus" />
  </div>
  <div v-else class="empty-state panel"><div class="empty-icon">⌕</div><h3>Задания не найдены</h3><p>Измени параметры поиска или добавь новое задание.</p><button class="button secondary" @click="filters.search=''; filters.subject=''; filters.priority=''; filters.status=''">Сбросить фильтры</button></div>
  <div v-if="showForm" class="modal-backdrop" @click.self="showForm = false"><div class="modal-panel"><TaskForm :task="editing" @save="save" @cancel="showForm = false" /></div></div>
</template>