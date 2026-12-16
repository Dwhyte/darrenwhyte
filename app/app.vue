<script setup lang="ts">
const dark = useState('dark', () => false)
onMounted(() => {
  dark.value = document.documentElement.classList.contains('dark')
})
const token = useRuntimeConfig().public.analyticsToken
if (token)
  useHead({
    script: [
      {
        defer: true,
        src: 'https://static.cloudflareinsights.com/beacon.min.js',
        'data-cf-beacon': JSON.stringify({ token }),
      },
    ],
  })
</script>
<template>
  <NuxtRouteAnnouncer />
  <a href="#main" class="sr-only focus:not-sr-only focus:fixed focus:z-[120] focus:bg-bg focus:p-3"
    >Skip to content</a
  >
  <NuxtPage />
  <DockNav />
</template>
