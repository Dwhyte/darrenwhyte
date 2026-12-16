<script setup lang="ts">
usePortfolioSeo()
</script>
<template>
  <div class="relative isolate">
    <div class="pgguide" aria-hidden="true"><i></i><i></i></div>
    <main id="main">
      <HeroIntro />
      <LogoMarquee />
      <LazyWorkSection :hydrate-on-visible="{ rootMargin: '180px' }" />
      <LazyDarrenAI hydrate-on-visible />
      <LazyEvieWall hydrate-on-visible />
      <AboutSection />
    </main>
    <ClosingCta />
  </div>
</template>
