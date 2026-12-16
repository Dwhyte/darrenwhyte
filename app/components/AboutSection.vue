<script setup lang="ts">
import { site } from '~~/content/site'
</script>
<template>
  <section id="about" aria-labelledby="about-title" class="mx-auto max-w-[720px] px-6 pt-[140px] pb-24">
    <div class="max-w-[672px]">
      <h2 id="about-title" class="mb-10 text-link"><MonoLabel text="(04) About" /></h2>
      <p class="mb-6 text-[clamp(20px,2vw,24px)] leading-[1.4] font-medium tracking-[-.02em]">
        {{ site.about[0] }}
      </p>
      <p class="mb-5 text-fg-3">{{ site.about[1] }}</p>
      <p class="text-fg-3">{{ site.about[2] }}</p>
    </div>
  </section>
</template>
