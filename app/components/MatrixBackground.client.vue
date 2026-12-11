<script setup>
const earthHost = ref(null)
const rainCanvas = ref(null)

const { start: startEarth, stop: stopEarth } = useMatrixEarth(earthHost)
const { start: startRain, stop: stopRain } = useMatrixRain(rainCanvas, {
  fps: 24,
  fontSize: 14,
})

onMounted(async () => {
  await nextTick()
  await startEarth()
  startRain()
})

onUnmounted(() => {
  stopEarth()
  stopRain()
})
</script>

<template>
  <div class="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
    <div class="absolute inset-0 bg-matrix-base" />

    <div ref="earthHost" class="matrix-earth-host absolute inset-0" />

    <canvas ref="rainCanvas" class="matrix-rain-canvas absolute inset-0 h-full w-full" />

    <div class="matrix-readability-scrim absolute inset-0" />
  </div>
</template>