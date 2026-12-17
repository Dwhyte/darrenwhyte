<script setup lang="ts">
const srcset = '/images/portrait-140.webp 1x, /images/portrait-280.webp 2x, /images/portrait-420.webp 3x'
useHead({
  link: [{ rel: 'preload', as: 'image', type: 'image/webp', imagesrcset: srcset, fetchpriority: 'high' }],
})
</script>
<template>
  <div class="portrait relative mt-6 mb-[30px] w-[160px]">
    <div class="pdrag relative">
      <span
        class="pbox absolute left-0 top-0 size-0 rounded-md border-[1.5px] border-pm bg-pm/10"
        aria-hidden="true"
      />
      <div class="pt relative px-[10px] pt-4 pb-1 dark:p-0">
        <img
          class="portrait-ink relative w-full dark:hidden"
          src="/images/portrait-ink.png"
          :srcset="srcset"
          alt="Ink portrait of Darren Whyte, drawn over his photo"
          width="930"
          height="930"
          fetchpriority="high"
          draggable="false"
        />
        <img
          class="relative hidden w-full rounded-[24px] dark:block"
          src="/images/darren.webp"
          alt="Darren Whyte"
          width="465"
          height="465"
          draggable="false"
        />
        <svg
          class="absolute top-3 left-[10px] w-[140px] overflow-visible dark:hidden"
          viewBox="0 -14 465 480"
          fill="none"
          aria-hidden="true"
        >
          <defs>
            <mask id="portrait-reveal" maskUnits="userSpaceOnUse" x="0" y="0" width="140" height="140">
              <g transform="scale(.301075)" fill="none" stroke="white" stroke-linejoin="round">
                <path
                  class="ink-stroke"
                  d="M149 90 L371 103 L377 116 L149 129 L150 142 L371 155 L365 168 L150 181 L152 194 L375 207 L364 220 L147 233 L143 246 L375 259 L373 272 L143 285 L158 298 L377 311"
                  pathLength="1"
                  stroke-width="40"
                  style="animation-duration: 0.75s; animation-delay: 0.2s"
                />
                <path
                  class="ink-stroke"
                  d="M162 -10 L362 4 L355 18 L152 32 L160 46 L353 60 L355 74 L156 88"
                  pathLength="1"
                  stroke-width="42"
                  style="animation-duration: 0.35s; animation-delay: 0.6s"
                />
                <path
                  class="ink-stroke"
                  d="M-28 290 L484 310 L484 330 L-15 350 L-20 370 L487 390 L485 410 L-17 430 L-21 450 L481 470"
                  pathLength="1"
                  stroke-width="58"
                  style="animation-duration: 0.7s; animation-delay: 0.85s"
                />
              </g>
            </mask>
          </defs>
          <g stroke="#D93A0F" stroke-width=".8" stroke-linecap="round">
            <path
              class="cons"
              pathLength="1"
              d="M262 6 C 312 6 352 62 352 150 C 352 236 312 296 262 296 C 212 296 172 236 172 150 C 172 62 212 6 262 6"
              style="animation-delay: 1.7s"
            />
            <path class="cons" pathLength="1" d="M264 -4 L 258 312" style="animation-delay: 2.14s" />
            <path class="cons" pathLength="1" d="M150 143 L 372 141" style="animation-delay: 2.4s" />
            <path class="cons" pathLength="1" d="M210 200 L 312 199" style="animation-delay: 2.66s" />
            <path class="cons" pathLength="1" d="M214 238 L 308 237" style="animation-delay: 2.84s" />
            <path
              class="cons"
              pathLength="1"
              d="M30 312 C 140 278 380 278 450 316"
              style="animation-delay: 3.1s"
            />
          </g>
        </svg>
      </div>
    </div>
    <AgentCursor role-name="PM" />
  </div>
</template>
