import { computed, ref } from 'vue'

export interface AuthUser {
  id: string
  email: string
}

const token = ref<string | null>(localStorage.getItem('accessToken'))
const user = ref<AuthUser | null>(
  localStorage.getItem('user') ? JSON.parse(localStorage.getItem('user') as string) : null,
)

export function useAuth() {
  const isAuthenticated = computed(() => !!token.value)

  function setAuth(accessToken: string, authUser: AuthUser) {
    token.value = accessToken
    user.value = authUser
    localStorage.setItem('accessToken', accessToken)
    localStorage.setItem('user', JSON.stringify(authUser))
  }

  function logout() {
    token.value = null
    user.value = null
    localStorage.removeItem('accessToken')
    localStorage.removeItem('user')
  }

  return {
    token,
    user,
    isAuthenticated,
    setAuth,
    logout,
  }
}
