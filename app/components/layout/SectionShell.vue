<script setup lang="ts">
defineProps<{ classInner?: string }>()
</script>
<template>
  <section class="px-(--gutter)">
    <div class="pl-(--inset)" :class="classInner"><slot /></div>
  </section>
</template>
