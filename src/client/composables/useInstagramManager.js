import { computed, ref } from 'vue';
import { fetchFollowing, fetchProfile, unfollowAccount } from '../services/instagramApi.js';

export function useInstagramManager() {
  const sessionId = ref('');
  const csrfToken = ref('');
  const user = ref(null);
  const followings = ref([]);
  const nextMaxId = ref(null);
  const hasMore = ref(false);
  const loading = ref(false);
  const loadingMessage = ref('');
  const errorMessage = ref('');
  const successMessage = ref('');
  const selectedIds = ref([]);

  const selectedCount = computed(() => selectedIds.value.length);
  const isReady = computed(() => Boolean(user.value));

  const setError = (message) => {
    errorMessage.value = message || '';
    if (message) {
      successMessage.value = '';
    }
  };

  const setSuccess = (message) => {
    successMessage.value = message || '';
    if (message) {
      errorMessage.value = '';
    }
  };

  const resetState = () => {
    followings.value = [];
    nextMaxId.value = null;
    hasMore.value = false;
    selectedIds.value = [];
  };

  const toggleSelection = (id) => {
    const idx = selectedIds.value.findIndex((item) => String(item) === String(id));
    if (idx >= 0) {
      selectedIds.value.splice(idx, 1);
    } else {
      selectedIds.value.push(id);
    }
  };

  const clearSelection = () => {
    selectedIds.value = [];
  };

  const withLoading = async (message, fn) => {
    loading.value = true;
    loadingMessage.value = message;
    try {
      await fn();
    } finally {
      loading.value = false;
      loadingMessage.value = '';
    }
  };

  const initialize = async () => {
    const trimmedSession = sessionId.value.trim();
    if (!trimmedSession) {
      setError('Укажите значение sessionid из куков Instagram.');
      return;
    }

    try {
      await withLoading('Загружаем профиль и список подписок...', async () => {
        setError('');
        setSuccess('');

        const profile = await fetchProfile({
          sessionId: trimmedSession,
          csrfToken: csrfToken.value.trim()
        });

        user.value = profile.user;
        resetState();
        const loaded = await fetchFollowings();
        if (loaded) {
          setSuccess('Данные профиля и подписок успешно загружены.');
        }
      });
    } catch (error) {
      console.error(error);
      setError(error.message || 'Не удалось загрузить профиль.');
    }
  };

  const fetchFollowings = async (loadMore = false) => {
    if (!user.value) {
      return false;
    }
    if (loadMore && !hasMore.value) {
      return false;
    }

    try {
      await withLoading(loadMore ? 'Загружаем ещё подписки...' : 'Загружаем подписки...', async () => {
        setError('');

        const response = await fetchFollowing({
          sessionId: sessionId.value.trim(),
          csrfToken: csrfToken.value.trim(),
          userId: String(user.value.id),
          maxId: loadMore ? nextMaxId.value : undefined
        });

        if (loadMore) {
          followings.value = [...followings.value, ...response.users];
        } else {
          followings.value = response.users;
        }

        nextMaxId.value = response.nextMaxId;
        hasMore.value = Boolean(response.hasMore);
      });

      return true;
    } catch (error) {
      console.error(error);
      setError(error.message || 'Не удалось загрузить подписки.');
      return false;
    }
  };

  const removeFollowingLocally = (id) => {
    const idString = String(id);
    followings.value = followings.value.filter((item) => String(item.id) !== idString);
    selectedIds.value = selectedIds.value.filter((item) => String(item) !== idString);
  };

  const unfollowSingle = async (id) => {
    const trimmedSession = sessionId.value.trim();
    const trimmedCsrf = csrfToken.value.trim();
    if (!trimmedSession || !trimmedCsrf) {
      throw new Error('Для отписки требуется sessionid и csrftoken.');
    }

    await unfollowAccount({
      sessionId: trimmedSession,
      csrfToken: trimmedCsrf,
      targetId: String(id)
    });

    removeFollowingLocally(id);
  };

  const unfollowSelected = async () => {
    if (selectedIds.value.length === 0) {
      setError('Выберите хотя бы одного пользователя.');
      return;
    }

    if (!csrfToken.value.trim()) {
      setError('Для отписки требуется csrftoken из куков Instagram.');
      return;
    }

    try {
      await withLoading('Отписываемся от выбранных пользователей...', async () => {
        setError('');
        setSuccess('');

        const ids = [...selectedIds.value];
        for (const id of ids) {
          await unfollowSingle(id);
        }

        setSuccess(`Успешно отписались от ${ids.length} аккаунтов.`);
      });
    } catch (error) {
      console.error(error);
      setError(error.message || 'Не удалось выполнить отписку.');
    }
  };

  const unfollowUser = async (id) => {
    if (!csrfToken.value.trim()) {
      setError('Для отписки требуется csrftoken из куков Instagram.');
      return;
    }

    try {
      await withLoading('Отписка от аккаунта...', async () => {
        setError('');
        setSuccess('');

        await unfollowSingle(id);
        setSuccess('Вы успешно отписались.');
      });
    } catch (error) {
      console.error(error);
      setError(error.message || 'Не удалось отписаться от пользователя.');
    }
  };

  return {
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
    selectedCount,
    isReady,
    initialize,
    fetchFollowings,
    unfollowSelected,
    unfollowUser,
    toggleSelection,
    clearSelection
  };
}
