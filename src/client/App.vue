<script setup>
import TokenForm from './components/TokenForm.vue';
import StatusBanner from './components/StatusBanner.vue';
import FollowingManager from './components/FollowingManager.vue';
import { useInstagramManager } from './composables/useInstagramManager.js';

const manager = useInstagramManager();

const {
  sessionId,
  csrfToken,
  user,
  followings,
  hasMore,
  loading,
  loadingMessage,
  errorMessage,
  successMessage,
  selectedIds,
  isReady,
  initialize,
  fetchFollowings,
  clearSelection,
  toggleSelection,
  unfollowSelected,
  unfollowUser
} = manager;
</script>

<template>
  <div class="app-wrapper">
    <h1>Instagram Unfollow Manager</h1>
    <p class="description">
      Утилита помогает загрузить список ваших подписок и быстро отписаться от ненужных.
      Все запросы выполняются напрямую к Instagram через ваш sessionid/csrftoken.
    </p>

    <section>
      <h2>1. Подключение</h2>
      <TokenForm
        v-model:session-id="sessionId"
        v-model:csrf-token="csrfToken"
        :loading="loading"
        @submit="initialize"
      />
      <StatusBanner v-if="loading && loadingMessage" type="info" :message="loadingMessage" />
      <StatusBanner type="error" :message="errorMessage" />
      <StatusBanner type="success" :message="successMessage" />
    </section>

    <FollowingManager
      v-if="isReady"
      :user="user"
      :followings="followings"
      :selected-ids="selectedIds"
      :has-more="hasMore"
      :loading="loading"
      @load-more="fetchFollowings(true)"
      @clear-selection="clearSelection"
      @toggle-selection="toggleSelection"
      @unfollow-selected="unfollowSelected"
      @unfollow-user="unfollowUser"
    />

    <p class="footer-note">
      Подсказка: откройте instagram.com, авторизуйтесь, затем в инструментах разработчика
      найдите значения куков sessionid и csrftoken для домена instagram.com и вставьте их выше.
    </p>
  </div>
</template>
