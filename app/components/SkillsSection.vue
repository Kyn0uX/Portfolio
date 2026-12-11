<script setup>
import { site } from '~/data/site'

const groups = computed(() => {
  const defs = site.skillGroups ?? []
  return defs.filter((g) => (site.skills?.[g.key]?.length ?? 0) > 0)
})
</script>

<template>
  <section id="skills" data-scroll-section class="scroll-section relative px-5 py-24 sm:py-28">
    <div class="glass-section mx-auto max-w-6xl p-5 sm:p-8 lg:p-10">
      <SectionHeading tag="// skills.json" title="Tech stack" />

      <div class="grid items-stretch gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <article
          v-for="(group, gi) in groups"
          :key="group.key"
          v-reveal="{ type: 'up', delay: Math.min(gi * 55, 440) }"
          class="neo-surface flex h-full min-w-0 flex-col rounded-3xl p-6 transition hover:shadow-glass sm:p-7"
        >
          <header class="shrink-0 border-b border-white/10 pb-4">
            <p v-if="group.sectionTag" class="section-kicker-sm">
              {{ group.sectionTag }}
            </p>
            <h3 class="mt-1 font-display text-lg font-bold tracking-tight text-slate-100 sm:text-xl">
              {{ group.label }}
            </h3>
            <p v-if="group.description" class="mt-2 text-sm leading-relaxed text-slate-400">
              {{ group.description }}
            </p>
          </header>

          <div
            class="mt-4 flex min-h-[5rem] flex-1 flex-col rounded-2xl border border-white/10 bg-slate-950/35 p-4 sm:min-h-[5.5rem] sm:p-5"
          >
            <ul class="m-0 flex list-none flex-wrap content-start gap-2 p-0">
              <li v-for="skill in site.skills[group.key]" :key="skill" class="max-w-full">
                <TTag
                  size="small"
                  variant="light"
                  class="!max-w-full !whitespace-normal !rounded-lg !border !border-white/20 !bg-white/10 !px-2.5 !py-1 !text-center !text-xs !leading-snug !text-slate-300"
                >
                  {{ skill }}
                </TTag>
              </li>
            </ul>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>