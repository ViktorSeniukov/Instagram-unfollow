<script setup>
import { computed } from 'vue';

const props = defineProps({
  type: {
    type: String,
    default: 'info'
  },
  message: {
    type: String,
    default: ''
  }
});

const classes = computed(() => [
  'status-box',
  props.type === 'error' ? 'error' : '',
  props.type === 'success' ? 'success' : ''
]);
</script>

<template>
  <div v-if="props.message" :class="classes">
    {{ props.message }}
  </div>
</template>
