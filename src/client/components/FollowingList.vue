<script setup>
import FollowingItem from './FollowingItem.vue';

const props = defineProps({
  followings: {
    type: Array,
    default: () => []
  },
  selectedIds: {
    type: Array,
    default: () => []
  },
  loading: {
    type: Boolean,
    default: false
  }
});

const emit = defineEmits(['toggle', 'unfollow']);

const isSelected = (id) => props.selectedIds.some((item) => String(item) === String(id));
</script>

<template>
  <div class="following-list">
    <FollowingItem
      v-for="item in props.followings"
      :key="item.id"
      :user="item"
      :checked="isSelected(item.id)"
      :disabled="props.loading"
      @toggle="emit('toggle', item.id)"
      @unfollow="emit('unfollow', item.id)"
    />
  </div>
</template>
