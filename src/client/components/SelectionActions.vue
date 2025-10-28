<script setup>
const props = defineProps({
  totalFollowings: {
    type: Number,
    default: 0
  },
  selectedCount: {
    type: Number,
    default: 0
  },
  hasMore: {
    type: Boolean,
    default: false
  },
  loading: {
    type: Boolean,
    default: false
  }
});

const emit = defineEmits(['load-more', 'clear-selection', 'unfollow-selected']);
</script>

<template>
  <div class="following-controls">
    <div>
      Загружено: {{ props.totalFollowings }}
      <template v-if="props.selectedCount > 0"> • Выбрано: {{ props.selectedCount }}</template>
    </div>
    <div class="actions">
      <button
        class="secondary"
        type="button"
        @click="emit('load-more')"
        :disabled="props.loading || !props.hasMore"
      >
        Загрузить ещё
      </button>
      <button
        class="secondary"
        type="button"
        @click="emit('clear-selection')"
        :disabled="props.loading || props.selectedCount === 0"
      >
        Снять выделение
      </button>
      <button
        class="destructive"
        type="button"
        @click="emit('unfollow-selected')"
        :disabled="props.loading || props.selectedCount === 0"
      >
        Отписаться от выбранных
      </button>
    </div>
  </div>
</template>
