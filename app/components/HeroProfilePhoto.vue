<script setup>
import { site } from '~/data/site'

defineProps({
  visible: { type: Boolean, default: true },
})

const { resolveSrc, mediaUrl, isVisible, onMediaError } = usePublicMedia()
const introReady = inject('introReady', ref(true))
const profileFailed = ref(false)

const profilePath = computed(() => site.media?.profile ?? '')
const showFigure = computed(() => Boolean(profilePath.value && introReady.value))

const profileSrc = computed(() => {
  if (!introReady.value || profileFailed.value) return null
  const raw = profilePath.value
  if (!raw) return null
  if (typeof raw === 'string' && raw.startsWith('/uploads/')) {
    return isVisible(raw) ? resolveSrc(raw) : null
  }
  return resolveSrc(raw)
})

useHead(() => {
  const href = mediaUrl(profilePath.value)
  if (!href || !profilePath.value?.startsWith?.('/uploads/')) return {}
  return {
    link: [{ rel: 'preload', as: 'image', href, fetchpriority: 'high' }],
  }
})

const objectPosition = computed(
  () => site.media?.profilePosition || 'center 20%',
)
</script>

<template>
  <figure
    v-if="showFigure"
    class="hero-profile"
    :class="{ 'hero-profile--visible': visible }"
  >
    <div class="liquid-border glass-strong overflow-hidden rounded-2xl p-2 shadow-glass-lg">
      <div class="hero-profile-frame">
        <img
          v-if="profileSrc"
          :src="profileSrc"
          :alt="site.media.profileAlt || site.name"
          class="hero-profile-img"
          :style="{ objectPosition }"
          width="400"
          height="320"
          loading="eager"
          fetchpriority="high"
          decoding="async"
          @error="profileFailed = true; onMediaError(profilePath)"
        />
        <div
          v-else-if="profileFailed || !isVisible(profilePath)"
          class="flex h-full min-h-[180px] flex-col items-center justify-center gap-2 bg-slate-900/60 px-4 text-center"
        >
          <p class="font-mono text-xs text-slate-400">Image not found</p>
        </div>
      </div>
    </div>
  </figure>
</template>
