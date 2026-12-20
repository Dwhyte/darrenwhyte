<script setup lang="ts">
import { site } from '~~/content/site'
const root = useTemplateRef('root')
const { state: s, visible } = useHeroTimeline(root)
const [before, after] = site.headline.split('love')
const action = useState('composerAction', () => 'idle')
</script>
<template>
  <SectionShell
    id="top"
    aria-labelledby="name"
    class="relative overflow-hidden pt-[clamp(36px,4.5vw,64px)] pb-[clamp(88px,10vw,140px)]"
    :class="{ paused: !visible }"
  >
    <div aria-hidden="true" class="absolute inset-y-0 inset-x-(--gutter)">
      <div class="mx-auto h-full w-px bg-hairline/70" />
    </div>
    <ThemeSwitch />
    <div ref="root" class="hero relative max-w-[1060px]" :data-agent-stage="s.agentStage">
      <h1 id="name" class="in text-[20px] leading-[1.3] font-medium tracking-[-.02em]">{{ site.name }}</h1>
      <p class="in mt-0.5 font-mono text-[13px] text-fg-4">{{ site.meta }}</p>
      <PortraitCard />
      <div class="relative z-10">
        <p class="hdin mb-[58px] text-[clamp(40px,6vw,86px)] leading-[1.02] tracking-[-.045em] font-medium">
          <span class="sr-only">{{ site.headline }}</span>
          <span aria-hidden="true"
            >{{ before
            }}<span class="love relative inline-block whitespace-nowrap">
              <span
                class="hsel absolute -inset-x-[10px] max-[760px]:-inset-x-1 top-[4%] -bottom-[2%] border-[1.5px] border-designer"
                :class="{ on: s.selected }"
              >
                <span
                  v-for="corner in [
                    '-left-1 -top-1',
                    '-right-1 -top-1',
                    '-left-1 -bottom-1',
                    '-right-1 -bottom-1',
                  ]"
                  :key="corner"
                  class="absolute size-[7px] rounded-full border-[1.5px] border-designer bg-white"
                  :class="corner"
                />
              </span>
              <span class="word" :class="{ 'italic text-link': s.italic }">love</span>
              <span
                class="htool absolute top-[calc(100%+14px)] flex items-center gap-1 rounded-[10px] bg-[#111] px-2 py-1.5 font-mono text-[13px] leading-none tracking-normal text-[#e8e8e8] shadow-xl"
                :class="{ on: s.toolbar }"
              >
                <span class="mr-1 border-r border-[#333] px-2 py-1.5 max-[760px]:hidden">Semibold ⌃</span
                ><span class="tbi">B</span><span class="tbi tbi-on italic" :class="{ on: s.italic }">I</span
                ><span class="tbi underline">U</span><span class="tbi line-through">S</span>
              </span></span
            >{{ after }}<span class="end inline-block h-[.9em] w-0 align-baseline"
          /></span>
        </p>
      </div>
      <div class="intro-copy relative mb-8 max-w-[620px]">
        <span
          class="absolute -inset-x-4 -inset-y-3 rounded-xl border-[1.5px] border-dashed border-blue transition-opacity min-[761px]:-left-2"
          :class="{ 'opacity-0': !s.box }"
          aria-hidden="true"
        />
        <p class="text-[18px] leading-[1.6] text-fg-3" :class="s.paragraph ? 'in' : 'pre'">
          <span class="sr-only">{{ site.intro + site.experience }}</span><span aria-hidden="true"
            >{{ site.intro }}<span :class="{ writing: s.box }">{{ site.experience.slice(0, s.typed) }}</span
            ><span class="unwritten">{{ site.experience.slice(s.typed) }}</span></span
          >
        </p>
        <AgentCursor role-name="Agent" :class="{ go: s.agent }" />
      </div>
      <div
        class="flex flex-col items-start gap-y-2 min-[761px]:flex-row min-[761px]:flex-wrap min-[761px]:items-center min-[761px]:gap-x-[22px] min-[761px]:gap-y-3"
        :class="s.buttons ? 'in' : 'pre'"
      >
        <SpecularButton hero :on="s.on" href="#ai" @click="action = 'role'"
          >See how I fit your role</SpecularButton
        >
        <a
          href="#work"
          class="inline-flex min-h-11 items-center text-[15px] underline decoration-[#c9c9c9] underline-offset-5"
          >Explore my work</a
        >
        <span class="hidden font-mono text-[12px] text-fg-4 min-[761px]:inline">One person. Every hat.</span>
      </div>
      <AgentCursor role-name="Engineer" :class="s.engineer" />
      <AgentCursor role-name="Designer" :class="s.designer" />
    </div>
  </SectionShell>
</template>
