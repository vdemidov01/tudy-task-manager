import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import TaskForm from './TaskForm.vue'

describe('TaskForm', () => {
  it('shows validation error when title is empty', async () => {
    const wrapper = mount(TaskForm)
    await wrapper.find('form').trigger('submit')
    expect(wrapper.text()).toContain('Введите название задания')
    expect(wrapper.emitted('save')).toBeFalsy()
  })

  it('emits valid form data', async () => {
    const wrapper = mount(TaskForm)
    await wrapper.find('input[placeholder="Например, подготовить презентацию"]').setValue('Лабораторная')
    await wrapper.find('input[placeholder="Например, Веб-разработка"]').setValue('Физика')
    await wrapper.find('input[type="date"]').setValue('2026-12-22')
    await wrapper.find('form').trigger('submit')
    expect(wrapper.emitted('save')).toHaveLength(1)
    expect(wrapper.emitted('save')[0][0].title).toBe('Лабораторная')
  })
})