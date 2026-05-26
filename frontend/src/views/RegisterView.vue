<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useMutation } from '@vue/apollo-composable'
import { REGISTER } from '@/graphql/operations'
import { useAuth } from '@/composables/useAuth'

const router = useRouter()
const { setAuth } = useAuth()

const email = ref('')
const password = ref('')
const error = ref('')

const { mutate: register, loading } = useMutation(REGISTER)

async function onSubmit() {
  error.value = ''
  try {
    const result = await register({ input: { email: email.value, password: password.value } })
    const data = result?.data?.register
    if (!data) {
      error.value = 'Registration failed'
      return
    }
    setAuth(data.accessToken, data.user)
    await router.push('/')
  } catch (e) {
    error.value = e instanceof Error ? e.message : 'Registration failed'
  }
}
</script>

<template>
  <main class="page">
    <div class="card card-narrow">
      <h1 class="page-title text-center">Join the blog</h1>
      <p class="page-subtitle text-center" style="margin-bottom: 1.5rem">Create an account in seconds</p>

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
            minlength="6"
            autocomplete="new-password"
          />
        </div>
        <p v-if="error" class="alert-error">{{ error }}</p>
        <button type="submit" class="btn btn-primary" :disabled="loading" style="width: 100%">
          {{ loading ? 'Creating…' : 'Sign up' }}
        </button>
      </form>

      <p class="link-row">
        Already have an account? <RouterLink to="/login">Log in</RouterLink>
      </p>
    </div>
  </main>
</template>
