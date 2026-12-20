<script setup lang="ts">
const props = defineProps<{ roleName: 'PM' | 'Engineer' | 'Agent' | 'Designer'; tagOnly?: boolean }>()
const id = computed(() => ({ PM: 'pm', Engineer: 'e2', Agent: 'agt', Designer: 'des' })[props.roleName])
const color = computed(
  () => ({ PM: 'pm', Engineer: 'eng', Agent: 'agent', Designer: 'designer' })[props.roleName],
)
</script>
<template>
  <span
    aria-hidden="true"
    :data-agent="id"
    :style="{ '--ac': 'var(--color-' + color + ')' }"
    :class="
      tagOnly
        ? 'absolute left-4 top-4 z-2'
        : ['hc absolute pointer-events-none z-[22]', 'hc-' + (id === 'e2' ? 'eng2' : id)]
    "
  >
    <span class="agent-glide block">
      <span :class="['block', !tagOnly && (id === 'e2' ? 'engfl' : 'hfl-' + id)]">
        <template v-if="!tagOnly">
          <span
            :class="'hrip hrip-' + id"
            class="absolute -top-[9px] -left-[9px] size-[22px] rounded-full border-2 border-(--ac)"
          />
          <svg :class="'hpr-' + id" width="20" height="20" viewBox="0 0 20 20" class="origin-[3px_2px]">
            <path
              d="M3 2l14 6.5-6 1.6-2.4 6.1z"
              fill="var(--ac)"
              stroke="#fff"
              stroke-width="1.2"
              stroke-linejoin="round"
            />
          </svg>
        </template>
        <span
          class="alab inline-block rounded-[7px] border bg-bg px-[9px] py-[3px] font-mono text-[12px] leading-[1.4] whitespace-nowrap text-(--ac) border-(--ac)"
          :class="!tagOnly && 'ml-[14px] mt-0.5'"
          ><span class="agent-role">Darren · {{ roleName }}</span>
          <span v-if="id === 'e2' && !tagOnly" class="agent-fusion hidden">
            <span class="agent-stacking flex items-center gap-1.5"
              >Darren <span class="agent-spinner"
            /></span>
            <span class="agent-merged">Darren Agent</span>
          </span>
        </span>
      </span>
    </span>
  </span>
</template>
