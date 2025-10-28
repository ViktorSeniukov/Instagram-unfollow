<script setup>
const props = defineProps({
  user: {
    type: Object,
    required: true
  },
  checked: {
    type: Boolean,
    default: false
  },
  disabled: {
    type: Boolean,
    default: false
  }
});

const emit = defineEmits(['toggle', 'unfollow']);
</script>

<template>
  <div class="following-item">
    <div class="checkbox-wrapper">
      <input type="checkbox" :checked="props.checked" :disabled="props.disabled" @change="emit('toggle')" />
    </div>
    <div class="following-details">
      <span class="username">@{{ props.user.username }}</span>
      <span>{{ props.user.fullName }}</span>
      <div class="badges">
        <span v-if="props.user.isPrivate" class="badge">Приватный</span>
        <span v-if="props.user.isVerified" class="badge">Верифицирован</span>
      </div>
    </div>
    <div class="inline-actions">
      <a class="secondary" :href="'https://instagram.com/' + props.user.username" target="_blank" rel="noopener noreferrer">
        Открыть
      </a>
      <button class="secondary" type="button" :disabled="props.disabled" @click="emit('unfollow')">
        Отписаться
      </button>
    </div>
  </div>
</template>
