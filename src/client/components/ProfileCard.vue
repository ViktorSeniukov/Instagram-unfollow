<script setup>
const props = defineProps({
  user: {
    type: Object,
    required: true
  }
});
</script>

<template>
  <div class="profile-card">
    <img :src="props.user.profilePic" :alt="props.user.username" />
    <div>
      <div class="username">@{{ props.user.username }}</div>
      <div>{{ props.user.fullName }}</div>
    </div>
  </div>
</template>
