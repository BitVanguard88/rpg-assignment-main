<script setup lang="ts">
import { RouterLink, RouterView } from 'vue-router'
import { useAuth } from '@/composables/useAuth'

const { isAuthenticated, user, logout } = useAuth()

function initial(email?: string) {
  return email?.charAt(0).toUpperCase() ?? '?'
}
</script>

<template>
  <div class="layout">
    <header class="header">
      <RouterLink to="/" class="brand">
        <span class="brand-mark">B</span>
        <span class="brand-name">Blog</span>
      </RouterLink>

      <nav class="nav">
        <RouterLink to="/" class="nav-link">Feed</RouterLink>
        <RouterLink v-if="isAuthenticated" to="/new" class="nav-link nav-link--cta">
          Write
        </RouterLink>
        <template v-if="!isAuthenticated">
          <RouterLink to="/login" class="nav-link">Log in</RouterLink>
          <RouterLink to="/register" class="nav-link nav-link--pill">Sign up</RouterLink>
        </template>
        <div v-else class="user-menu">
          <span class="user-avatar">{{ initial(user?.email) }}</span>
          <span class="user-email">{{ user?.email }}</span>
          <button type="button" class="btn btn-ghost btn-sm" @click="logout">Log out</button>
        </div>
      </nav>
    </header>

    <RouterView />
  </div>
</template>

<style scoped>
.layout {
  min-height: 100vh;
}

.header {
  position: sticky;
  top: 0;
  z-index: 10;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  height: var(--header-height);
  padding: 0 1.25rem;
  background: rgba(255, 255, 255, 0.85);
  backdrop-filter: blur(10px);
  border-bottom: 1px solid var(--border);
}

.brand {
  display: flex;
  align-items: center;
  gap: 0.55rem;
  color: var(--text);
  text-decoration: none;
  font-weight: 700;
}

.brand:hover {
  color: var(--text);
}

.brand-mark {
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--accent);
  color: #fff;
  border-radius: var(--radius-sm);
  font-size: 0.95rem;
}

.brand-name {
  font-size: 1.1rem;
  letter-spacing: -0.02em;
}

.nav {
  display: flex;
  align-items: center;
  gap: 0.35rem;
  flex-wrap: wrap;
}

.nav-link {
  padding: 0.45rem 0.75rem;
  border-radius: var(--radius-sm);
  color: var(--text-muted);
  font-weight: 500;
  font-size: 0.9rem;
  text-decoration: none;
  transition: color 0.15s, background 0.15s;
}

.nav-link:hover {
  color: var(--text);
  background: var(--surface-muted);
}

.nav-link.router-link-active {
  color: var(--accent);
  background: var(--accent-soft);
}

.nav-link--cta.router-link-active,
.nav-link--cta {
  color: #fff;
  background: var(--accent);
}

.nav-link--cta:hover {
  background: var(--accent-hover);
  color: #fff;
}

.nav-link--pill {
  background: var(--text);
  color: #fff !important;
}

.nav-link--pill:hover {
  background: #292524;
  color: #fff !important;
}

.user-menu {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-left: 0.25rem;
  padding-left: 0.75rem;
  border-left: 1px solid var(--border);
}

.user-avatar {
  width: 28px;
  height: 28px;
  border-radius: 50%;
  background: var(--accent-soft);
  color: var(--accent);
  font-size: 0.7rem;
  font-weight: 700;
  display: flex;
  align-items: center;
  justify-content: center;
}

.user-email {
  font-size: 0.8rem;
  color: var(--text-muted);
  max-width: 140px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.btn-sm {
  padding: 0.4rem 0.7rem;
  font-size: 0.8rem;
}

@media (max-width: 640px) {
  .user-email {
    display: none;
  }
}
</style>
