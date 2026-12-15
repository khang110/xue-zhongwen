<script setup lang="ts">
const { user } = useUserSession()
const useSimplifiedChars = useSimplified()
const route = useRoute()

const navItems = [
  { to: '/', label: 'Bài học', icon: 'book' },
  { to: '/review', label: 'Ôn tập', icon: 'cards' },
  { to: '/characters', label: 'Chữ Hán', icon: 'hanzi' },
  { to: '/search', label: 'Tìm từ', icon: 'search' }
] as const

function isActive(to: string): boolean {
  if (to === '/') return route.path === '/' || route.path.startsWith('/lessons')
  if (to === '/characters') return route.path.startsWith('/characters') || route.path.startsWith('/writing')
  return route.path.startsWith(to)
}

const initial = computed(() => (user.value?.name ?? user.value?.email ?? '?').trim().charAt(0).toUpperCase())
</script>

<template>
  <div class="min-h-screen bg-paper pb-[72px] sm:pb-0">
    <header class="sticky top-0 z-10 border-b border-paper-line/70 bg-paper/90 backdrop-blur">
      <div class="mx-auto flex max-w-[1160px] items-center gap-4 px-4 py-3 sm:px-6">
        <NuxtLink to="/" class="flex items-center gap-2.5" aria-label="Về trang chủ">
          <span class="seal-mark h-9 w-9 shrink-0 border-2 border-seal-600 font-hanzi text-xl font-semibold text-seal-600">學</span>
          <span class="font-heading text-[19px] font-bold leading-none text-ink-800">Học tiếng Trung</span>
        </NuxtLink>

        <!-- Điều hướng chính trên màn hình rộng -->
        <nav class="ml-4 hidden items-center gap-1 sm:flex" aria-label="Điều hướng chính">
          <NuxtLink
            v-for="item in navItems"
            :key="item.to"
            :to="item.to"
            class="nav-link"
            :class="{ 'nav-link--active': isActive(item.to) }"
            :aria-current="isActive(item.to) ? 'page' : undefined"
          >
            {{ item.label }}
          </NuxtLink>
        </nav>

        <div class="ml-auto flex items-center gap-2.5">
          <StreakBadge />
          <div class="inline-flex rounded-full border border-paper-line bg-white p-0.5 font-hanzi text-[14px]" role="group" aria-label="Kiểu chữ Hán">
            <button
              type="button"
              class="rounded-full px-2.5 py-1 transition"
              :class="!useSimplifiedChars ? 'bg-ink-800 text-paper' : 'text-ink-600 hover:text-ink-900'"
              :aria-pressed="!useSimplifiedChars"
              title="Chữ phồn thể"
              @click="useSimplifiedChars = false"
            >繁</button>
            <button
              type="button"
              class="rounded-full px-2.5 py-1 transition"
              :class="useSimplifiedChars ? 'bg-ink-800 text-paper' : 'text-ink-600 hover:text-ink-900'"
              :aria-pressed="useSimplifiedChars"
              title="Chữ giản thể"
              @click="useSimplifiedChars = true"
            >简</button>
          </div>
          <NuxtLink
            to="/profile"
            class="flex h-9 items-center gap-2 rounded-full bg-white py-0.5 pl-0.5 pr-0.5 text-sm font-semibold text-ink-700 transition hover:bg-black/5 sm:pr-3.5"
            :class="isActive('/profile') ? 'ring-2 ring-seal-600' : 'border border-paper-line'"
            aria-label="Hồ sơ cá nhân"
          >
            <span class="grid h-8 w-8 place-items-center rounded-full bg-jade-500 font-bold text-paper">{{ initial }}</span>
            <span class="hidden sm:inline">Hồ sơ</span>
          </NuxtLink>
        </div>
      </div>
    </header>

    <main class="mx-auto max-w-[1160px] px-4 pb-20 pt-2 sm:px-6">
      <slot />
    </main>

    <!-- Thanh điều hướng dưới cùng cho điện thoại: dễ chạm bằng ngón cái -->
    <nav class="fixed inset-x-0 bottom-0 z-20 border-t border-paper-line bg-paper/95 backdrop-blur sm:hidden" aria-label="Điều hướng chính">
      <div class="mx-auto flex max-w-[480px]">
        <NuxtLink
          v-for="item in navItems"
          :key="item.to"
          :to="item.to"
          class="tab-link"
          :class="{ 'tab-link--active': isActive(item.to) }"
          :aria-current="isActive(item.to) ? 'page' : undefined"
        >
          <svg v-if="item.icon === 'book'" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" /><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" /></svg>
          <svg v-else-if="item.icon === 'cards'" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m12 2 10 5-10 5L2 7z" /><path d="m2 12 10 5 10-5" /><path d="m2 17 10 5 10-5" /></svg>
          <svg v-else-if="item.icon === 'search'" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
          <span v-else class="grid h-[22px] place-items-center font-hanzi text-[19px] font-semibold leading-none" aria-hidden="true">字</span>
          <span>{{ item.label }}</span>
        </NuxtLink>
      </div>
    </nav>
  </div>
</template>

<style scoped>
.nav-link {
  padding: 0.5rem 1rem;
  border-radius: 999px;
  font-size: 0.9375rem;
  font-weight: 600;
  color: #463f36;
  transition: background-color 0.15s, color 0.15s;
}
.nav-link:hover { background: rgba(0, 0, 0, 0.05); color: #7a2620; }
.nav-link--active,
.nav-link--active:hover { background: #962c22; color: #f3f1ea; }

.tab-link {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2px;
  padding: 0.5rem 0 0.625rem;
  font-size: 0.75rem;
  font-weight: 600;
  color: #7d7364;
}
.tab-link--active { color: #962c22; }
</style>
