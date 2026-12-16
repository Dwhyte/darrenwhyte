<template>
  <span class="wdemo" style="display: flex; align-items: center; gap: 32px"
    ><span style="display: grid; grid-template-columns: repeat(10, 14px); gap: 7px"
      ><span
        v-for="i in 60"
        :key="i"
        class="stdot block size-[14px] rounded-[4px] bg-[#e6e6e3]"
        :style="{ animationDelay: (i - 1) * 0.07 + 's' }"
      ></span></span
    ><span style="display: block; text-align: left"
      ><span
        style="
          display: block;
          font-weight: 500;
          font-size: 52px;
          line-height: 1;
          letter-spacing: -0.04em;
          color: var(--color-fg);
        "
        >4M+</span
      ><span
        style="
          display: block;
          font-family: var(--font-mono);
          font-size: 12px;
          color: var(--color-fg-3);
          margin-top: 8px;
        "
        >content items moved<br />across 60+ stations</span
      ></span
    ></span
  >
</template>
