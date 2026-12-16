<script setup lang="ts">
import { logos } from '~~/content/logos'
const track = useTemplateRef('track')
const visible = useVisible(track)
</script>
<template>
  <section class="lgband" aria-label="Companies Darren has built with">
    <p class="mb-7 pl-[calc(var(--gutter)+var(--inset))] font-mono text-[12px] text-fg-4">
      Teams and products I've built with
    </p>
    <div class="lgmask">
      <ul ref="track" class="lgtrack" :class="{ paused: !visible }">
        <template v-for="copy in 2" :key="copy">
          <li v-for="logo in logos" :key="logo.name" class="lgi" :aria-hidden="copy === 2 ? true : undefined">
            <a
              v-if="logo.url"
              class="lga min-h-11"
              :href="logo.url"
              :aria-label="logo.name"
              target="_blank"
              rel="noopener noreferrer"
              :tabindex="copy === 2 ? -1 : undefined"
            >
              <template v-if="logo.image">
                <img
                  v-for="file in [logo.image, logo.dark].filter(Boolean)"
                  :key="file"
                  class="lgimg"
                  :class="[
                    logo.invert ? 'lginv' : 'lgcol',
                    logo.dark ? (file === logo.dark ? 'lgdk' : 'lglt') : '',
                  ]"
                  :src="'/logos/' + file"
                  alt=""
                  :width="logo.width"
                  :height="logo.height"
                  :style="{ height: logo.height + 'px' }"
                  loading="lazy"
                  decoding="async"
                />
              </template>
              <template v-else>{{ logo.name }}</template> </a
            ><template v-else>{{ logo.name }}</template>
          </li></template
        >
      </ul>
    </div>
  </section>
</template>
