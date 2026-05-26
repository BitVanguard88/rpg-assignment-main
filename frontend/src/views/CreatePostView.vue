<script setup lang="ts">
import { ref } from 'vue'
import { RouterLink, useRouter } from 'vue-router'
import { useMutation } from '@vue/apollo-composable'
import { CREATE_POST } from '@/graphql/operations'

const router = useRouter()
const content = ref('')
const error = ref('')

const { mutate: createPost, loading } = useMutation(CREATE_POST)

async function onSubmit() {
  error.value = ''
  try {
    await createPost({ content: content.value })
    content.value = ''
    await router.push('/')
  } catch (e) {
    error.value = e instanceof Error ? e.message : 'Failed to create post'
  }
}
</script>

<template>
  <main class="page">
    <h1 class="page-title">New post</h1>
    <p class="page-subtitle">Plain text only — share something with everyone</p>

    <div class="card">
      <form class="form" @submit.prevent="onSubmit">
        <div class="field">
          <label for="content">Your post</label>
          <textarea id="content" v-model="content" rows="8" required placeholder="What's on your mind?" />
        </div>
        <p v-if="error" class="alert-error">{{ error }}</p>
        <div style="display: flex; gap: 0.75rem; flex-wrap: wrap">
          <button type="submit" class="btn btn-primary" :disabled="loading">
            {{ loading ? 'Publishing…' : 'Publish' }}
          </button>
          <RouterLink to="/" class="btn btn-ghost">Cancel</RouterLink>
        </div>
      </form>
    </div>
  </main>
</template>
