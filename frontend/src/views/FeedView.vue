<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { RouterLink } from 'vue-router'
import { useQuery, useSubscription } from '@vue/apollo-composable'
import { POST_CREATED, POSTS } from '@/graphql/operations'
import { useAuth } from '@/composables/useAuth'

const { user, isAuthenticated } = useAuth()
const notifications = ref<string[]>([])

const { result, loading, refetch } = useQuery(POSTS)

const posts = computed(() => result.value?.posts ?? [])
const refreshing = ref(false)

async function onRefresh() {
  refreshing.value = true
  try {
    await refetch()
  } finally {
    refreshing.value = false
  }
}

const { result: subscriptionResult } = useSubscription(POST_CREATED)

function initial(email: string) {
  return email.charAt(0).toUpperCase()
}

watch(subscriptionResult, (data) => {
  const post = data?.postCreated
  if (!post) return
  notifications.value.unshift(
    `${post.author.email} published a new post`,
  )
  void refetch()
})

watch(
  () => user.value?.email,
  () => {
    void refetch()
  },
)
</script>

<template>
  <main class="page">
    <div class="page-header">
      <div>
        <h1 class="page-title">Feed</h1>
        <p class="page-subtitle">
          <template v-if="user">Welcome back, {{ user.email.split('@')[0] }}</template>
          <template v-else>Read posts from everyone on the platform</template>
        </p>
      </div>
      <button
        type="button"
        class="btn btn-ghost"
        :disabled="refreshing"
        aria-label="Refresh feed"
        @click="onRefresh"
      >
        {{ refreshing ? 'Refreshing…' : 'Refresh' }}
      </button>
    </div>

    <section v-if="notifications.length" class="notifications">
      <p class="notifications-title">Live · {{ notifications.length }} new</p>
      <ul class="notify-list">
        <li v-for="(note, index) in notifications" :key="index" class="notify-item">
          {{ note }}
        </li>
      </ul>
    </section>

    <p v-if="loading && !result" class="loading">Loading posts…</p>

    <ul v-else class="post-list">
      <li v-for="post in posts" :key="post.id" class="post-card">
        <div class="meta">
          <span class="avatar">{{ initial(post.author.email) }}</span>
          <span>
            <strong>{{ post.author.email }}</strong>
            · {{ new Date(post.createdAt).toLocaleString() }}
          </span>
        </div>
        <p class="content">{{ post.content }}</p>
      </li>
      <li v-if="posts.length === 0" class="empty-state">
        <p>No posts yet.</p>
        <p v-if="isAuthenticated" class="text-muted" style="margin-top: 0.5rem">
          <RouterLink to="/new">Write the first one</RouterLink>
        </p>
        <p v-else class="text-muted" style="margin-top: 0.5rem">
          <RouterLink to="/register">Sign up</RouterLink> to start writing.
        </p>
      </li>
    </ul>
  </main>
</template>
