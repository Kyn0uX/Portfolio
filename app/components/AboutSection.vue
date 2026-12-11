<script setup>
import { site } from '~/data/site'

const { mediaUrl, isVisible, onMediaError } = usePublicMedia()

const aboutFailed = ref(false)

const aboutSrc = computed(() => {
  const src = site.media?.about
  if (!src) return null
  if (typeof src === 'string' && src.startsWith('/uploads/')) return mediaUrl(src)
  return src
})

const aboutAlt = computed(() => site.media?.aboutAlt || site.name)

const showAboutPhoto = computed(() => {
  if (!aboutSrc.value || aboutFailed.value) return false
  const raw = site.media?.about
  if (typeof raw === 'string' && raw.startsWith('/uploads/')) {
    return isVisible(raw)
  }
  return true
})

/** Split "Category — items" for readable label / value typography */
function parseDevStat(line) {
  const sep = ' — '
  const idx = line.indexOf(sep)
  if (idx === -1) return { label: line, value: '' }
  return { label: line.slice(0, idx), value: line.slice(idx + sep.length) }
}

const devStatRows = computed(() => (site.devStats ?? []).map((line) => parseDevStat(line)))
</script>

<template>
  <!-- No scroll-section parallax here — it blurs photos on many browsers -->
  <section id="about" class="relative px-5 py-24 sm:py-28">
    <div class="glass-section mx-auto max-w-6xl p-5 sm:p-8 lg:p-10">
      <SectionHeading tag="// about.md" title="Who is Kyle?" />

      <div class="grid items-stretch gap-6 sm:grid-cols-2">
        <article
          data-scroll-section
          class="scroll-section neo-surface flex h-full min-w-0 flex-col rounded-3xl p-6 transition hover:shadow-glass sm:p-7"
        >
          <header class="shrink-0 border-b border-white/10 pb-4">
            <p class="section-kicker-sm"><span class="text-emerald-400/70">//</span> about /</p>
            <h3 class="mt-1 font-display text-lg font-bold tracking-tight text-slate-100 sm:text-xl">
              About me
            </h3>
          </header>

          <div class="mt-5 flex flex-1 flex-col gap-5 sm:gap-6">
            <p
              v-for="(para, i) in site.about"
              :key="i"
              v-reveal="{ type: 'up', delay: i * 80 }"
              class="font-sans text-[0.9375rem] leading-[1.75] text-slate-300 sm:text-base sm:leading-7"
            >
              {{ para }}
            </p>
          </div>
        </article>

        <article
          v-reveal="{ type: 'up', delay: 120 }"
          data-scroll-section
          class="scroll-section neo-surface flex h-full min-w-0 flex-col rounded-3xl p-6 transition hover:shadow-glass sm:p-7"
        >
          <header class="shrink-0 border-b border-white/10 pb-4">
            <p class="section-kicker-sm"><span class="text-emerald-400/70">//</span> stats /</p>
            <h3 class="mt-1 font-display text-lg font-bold tracking-tight text-slate-100 sm:text-xl">
              Dev stats
            </h3>
          </header>

          <div
            class="mt-4 flex min-h-[5rem] flex-1 flex-col rounded-2xl border border-white/10 bg-slate-950/35 p-4 sm:min-h-[5.5rem] sm:p-5"
          >
            <ul class="m-0 flex list-none flex-col gap-4 p-0 sm:gap-5">
              <li
                v-for="(row, i) in devStatRows"
                :key="i"
                class="flex gap-3 text-[0.9375rem] leading-[1.65] text-slate-300 sm:text-base sm:leading-7"
              >
                <span class="mt-1 shrink-0 text-lime-400/85" aria-hidden="true">✓</span>
                <span class="min-w-0">
                  <span class="font-semibold text-slate-100">{{ row.label }}</span>
                  <template v-if="row.value">
                    <span class="text-slate-500"> — </span>
                    <span>{{ row.value }}</span>
                  </template>
                </span>
              </li>
            </ul>
          </div>
        </article>
      </div>

      <figure
        v-if="site.media?.about"
        class="about-photo-wrap neo-surface mx-auto mt-10 w-full max-w-[854px] overflow-hidden rounded-3xl p-2 shadow-glass"
      >
        <div class="overflow-hidden rounded-2xl border border-white/10 bg-slate-900/50">
          <img
            v-if="showAboutPhoto"
            :src="aboutSrc"
            :alt="aboutAlt"
            class="about-photo-img block h-auto w-full max-w-full"
            width="854"
            height="481"
            sizes="(max-width: 854px) 100vw, 854px"
            loading="lazy"
            decoding="async"
            @error="aboutFailed = true"
          />
          <div
            v-else
            class="flex min-h-[200px] items-center justify-center px-4 text-center font-mono text-xs text-slate-500"
          >
            Replace app/assets/media/who.jpg
          </div>
        </div>
        <figcaption
          class="flex flex-col gap-1 px-3 pb-2 pt-3 sm:flex-row sm:items-center sm:justify-between"
        >
          <p class="font-mono text-sm leading-relaxed text-slate-400">
            <span class="text-emerald-400/65">//</span>
            {{ site.media?.aboutCaption || 'Collaborating, brainstorming, and mentoring with college students' }}
          </p>
          <p class="font-mono text-xs text-slate-500 sm:text-sm">
            {{ site.media?.aboutCaptionOrg || 'ACATECH Aviation College' }}
          </p>
        </figcaption>
      </figure>
    </div>
  </section>
</template>