<script setup>
import { computed } from 'vue';
import ProfileCard from './ProfileCard.vue';
import SelectionActions from './SelectionActions.vue';
import FollowingList from './FollowingList.vue';

const props = defineProps({
  user: {
    type: Object,
    required: true
  },
  followings: {
    type: Array,
    default: () => []
  },
  selectedIds: {
    type: Array,
    default: () => []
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

const emit = defineEmits([
  'load-more',
  'clear-selection',
  'toggle-selection',
  'unfollow-selected',
  'unfollow-user'
]);

const totalFollowings = computed(() => props.followings.length);
const selectedCount = computed(() => props.selectedIds.length);
</script>

<template>
  <section>
    <h2>2. Управление подписками</h2>
    <ProfileCard :user="props.user" />

    <SelectionActions
      :total-followings="totalFollowings"
      :selected-count="selectedCount"
      :has-more="props.hasMore"
      :loading="props.loading"
      @load-more="emit('load-more')"
      @clear-selection="emit('clear-selection')"
      @unfollow-selected="emit('unfollow-selected')"
    />

    <FollowingList
      :followings="props.followings"
      :selected-ids="props.selectedIds"
      :loading="props.loading"
      @toggle="emit('toggle-selection', $event)"
      @unfollow="emit('unfollow-user', $event)"
    />

    <div class="load-more" v-if="props.hasMore">
      <button class="secondary" type="button" :disabled="props.loading" @click="emit('load-more')">
        Загрузить ещё
      </button>
    </div>
  </section>
</template>
