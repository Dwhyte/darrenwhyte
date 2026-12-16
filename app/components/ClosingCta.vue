<script setup lang="ts">
import { site } from '~~/content/site'
const action = useState('composerAction', () => 'idle')
</script>
<template>
  <footer>
    <SectionShell aria-labelledby="closing" class="pb-[120px]"
      ><div class="max-w-[672px]">
        <h2
          id="closing"
          class="mb-10 text-[clamp(26px,3vw,36px)] leading-[1.15] font-medium tracking-[-.03em]"
        >
          {{ site.closing }}
        </h2>
        <div class="flex flex-wrap items-center gap-x-8 gap-y-4">
          <a
            href="#contact"
            class="rounded-full bg-fg px-5 py-3 font-medium text-bg hover:bg-blue hover:text-white"
            @click="action = 'contact'"
            >Leave Darren a note</a
          >
          <a :href="site.linkedin" class="py-3 underline underline-offset-[6px]">LinkedIn ↗</a>
        </div>
        <div
          class="mt-24 flex flex-wrap justify-between gap-x-8 gap-y-2 border-t border-line pt-6 font-mono text-[11px] text-fg-3"
        >
          <span>© {{ new Date().getFullYear() }} Darren J Whyte</span
          ><span>Portrait: ink over photo, inked in on load</span>
        </div>
      </div></SectionShell
    >
  </footer>
</template>
