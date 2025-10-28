<script setup>
const props = defineProps({
  sessionId: {
    type: String,
    required: true
  },
  csrfToken: {
    type: String,
    required: true
  },
  loading: {
    type: Boolean,
    default: false
  }
});

const emit = defineEmits(['update:sessionId', 'update:csrfToken', 'submit']);

const updateSessionId = (event) => emit('update:sessionId', event.target.value);
const updateCsrfToken = (event) => emit('update:csrfToken', event.target.value);

const onSubmit = (event) => {
  event.preventDefault();
  emit('submit');
};
</script>

<template>
  <form class="token-form" @submit="onSubmit">
    <div class="input-group">
      <label for="sessionId">sessionid</label>
      <input
        id="sessionId"
        type="text"
        placeholder="Например, 123456789%3Aabcdef..."
        :value="props.sessionId"
        @input="updateSessionId"
        :disabled="props.loading"
        required
      />
    </div>
    <div class="input-group">
      <label for="csrfToken">csrftoken</label>
      <input
        id="csrfToken"
        type="text"
        placeholder="Рекомендуется указать для отписки"
        :value="props.csrfToken"
        @input="updateCsrfToken"
        :disabled="props.loading"
      />
    </div>
    <div class="input-group">
      <label>&nbsp;</label>
      <button class="primary" type="submit" :disabled="props.loading">
        Получить список подписок
      </button>
    </div>
  </form>
</template>
