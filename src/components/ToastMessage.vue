<script setup>
import { useTasksStore } from '../stores/tasks'
const store = useTasksStore()
</script>
<template><Transition name="toast"><div v-if="store.toast" class="toast" :class="store.toast.type" role="status">{{ store.toast.message }}</div></Transition></template>