import { beforeEach, describe, expect, it, vi } from 'vitest'
import { createPinia, setActivePinia } from 'pinia'
import { useTasksStore } from './tasks'

describe('tasks store', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
    localStorage.clear()
    vi.useFakeTimers()
  })

  it('starts with example tasks', () => {
    const store = useTasksStore()
    expect(store.tasks.length).toBe(3)
  })

  it('adds a task', () => {
    const store = useTasksStore()
    store.addTask({ title: 'Тест', subject: 'Математика', priority: 'Средний', dueDate: '2026-12-20', status: 'Новое' })
    expect(store.tasks).toHaveLength(4)
    expect(store.tasks[3].title).toBe('Тест')
  })

  it('updates an existing task', () => {
    const store = useTasksStore()
    const id = store.tasks[0].id
    expect(store.updateTask(id, { title: 'Новое название' })).toBe(true)
    expect(store.tasks[0].title).toBe('Новое название')
  })

  it('deletes a task', () => {
    const store = useTasksStore()
    store.deleteTask(store.tasks[0].id)
    expect(store.tasks).toHaveLength(2)
  })

  it('calculates statistics after status changes', () => {
    const store = useTasksStore()
    store.setStatus(store.tasks[0].id, 'Выполнено')
    expect(store.completed).toBe(2)
    expect(store.remaining).toBe(1)
    expect(store.total).toBe(3)
  })
})