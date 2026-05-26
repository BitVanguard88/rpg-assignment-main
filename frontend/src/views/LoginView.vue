<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useMutation } from '@vue/apollo-composable'
import { LOGIN } from '@/graphql/operations'
import { useAuth } from '@/composables/useAuth'

const router = useRouter()
const { setAuth } = useAuth()

const email = ref('')
const password = ref('')
const error = ref('')

const { mutate: login, loading } = useMutation(LOGIN)

async function onSubmit() {
  error.value = ''
  try {
    const result = await login({ input: { email: email.value, password: password.value } })
    const data = result?.data?.login
    if (!data) {
      error.value = 'Login failed'
      return
    }
    setAuth(data.accessToken, data.user)
    await router.push('/')
  } catch (e) {
    error.value = e instanceof Error ? e.message : 'Login failed'
  }
}
</script>

<template>
  <main class="page">
    <div class="card card-narrow">
      <h1 class="page-title text-center">Welcome back</h1>
      <p class="page-subtitle text-center" style="margin-bottom: 1.5rem">Log in to write and get notified</p>

      <form class="form" @submit.prevent="onSubmit">
        <div class="field">
          <label for="email">Email</label>
          <input id="email" v-model="email" type="email" required autocomplete="email" />
        </div>
        <div class="field">
          <label for="password">Password</label>
          <input
            id="password"
            v-model="password"
            type="password"
            required
            autocomplete="current-password"
          />
        </div>
        <p v-if="error" class="alert-error">{{ error }}</p>
        <button type="submit" class="btn btn-primary" :disabled="loading" style="width: 100%">
          {{ loading ? 'Signing in…' : 'Log in' }}
        </button>
      </form>

      <p class="link-row">
        No account? <RouterLink to="/register">Create one</RouterLink>
      </p>
    </div>
  </main>
</template>
