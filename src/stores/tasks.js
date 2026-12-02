import { computed, ref, watch } from 'vue'
import { defineStore } from 'pinia'
import { loadTasks, saveTasks } from '../services/taskService'

const sampleTasks = [
  { id: 1, title: 'Подготовить доклад по REST API', description: 'Описать методы GET, POST, PUT и DELETE.', subject: 'Веб-разработка', priority: 'Высокий', dueDate: '2026-12-08', status: 'В работе' },
  { id: 2, title: 'Решить задачи по алгебре', description: 'Выполнить упражнения из учебника.', subject: 'Алгебра', priority: 'Средний', dueDate: '2026-12-10', status: 'Новое' },
  { id: 3, title: 'Повторить основы JavaScript', description: 'Переменные, функции и массивы.', subject: 'Программирование', priority: 'Низкий', dueDate: '2026-12-04', status: 'Выполнено' }
]

export const STATUSES = ['Новое', 'В работе', 'Выполнено']
export const PRIORITIES = ['Низкий', 'Средний', 'Высокий']

export const useTasksStore = defineStore('tasks', () => {
  const tasks = ref(loadTasks() ?? sampleTasks)
  const toast = ref(null)
  let toastTimer

  watch(tasks, (value) => {
    if (!saveTasks(value)) notify('Не удалось сохранить данные в браузере', 'error')
  }, { deep: true })

  const total = computed(() => tasks.value.length)
  const completed = computed(() => tasks.value.filter(t => t.status === 'Выполнено').length)
  const remaining = computed(() => total.value - completed.value)

  function notify(message, type = 'success') {
    toast.value = { message, type, id: Date.now() }
    clearTimeout(toastTimer)
    toastTimer = setTimeout(() => { toast.value = null }, 3000)
  }

  function addTask(data) {
    tasks.value.push({ ...data, id: Date.now() + Math.floor(Math.random() * 1000) })
    notify('Задание добавлено')
  }

  function updateTask(id, data) {
    const index = tasks.value.findIndex(t => t.id === id)
    if (index < 0) return false
    tasks.value[index] = { ...tasks.value[index], ...data }
    notify('Изменения сохранены')
    return true
  }

  function deleteTask(id) {
    const before = tasks.value.length
    tasks.value = tasks.value.filter(t => t.id !== id)
    if (tasks.value.length !== before) notify('Задание удалено')
  }

  function setStatus(id, status) {
    const task = tasks.value.find(t => t.id === id)
    if (task && STATUSES.includes(status)) {
      task.status = status
      notify('Статус обновлён')
    }
  }

  return { tasks, toast, total, completed, remaining, addTask, updateTask, deleteTask, setStatus, notify }
})