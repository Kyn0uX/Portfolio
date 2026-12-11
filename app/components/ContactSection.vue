<script setup>
import { site } from '~/data/site'

const notify = useNotify()
const copied = ref(false)

async function copyEmail() {
  const text = site.email
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text)
    } else {
      const ta = document.createElement('textarea')
      ta.value = text
      ta.setAttribute('readonly', '')
      ta.style.position = 'fixed'
      ta.style.left = '-9999px'
      document.body.appendChild(ta)
      ta.select()
      document.execCommand('copy')
      document.body.removeChild(ta)
    }
    copied.value = true
    notify.success('Email copied to clipboard')
    setTimeout(() => {
      copied.value = false
    }, 2500)
  } catch {
    notify.warning('Copy failed — select the address and copy manually.')
  }
}
</script>

<template>
  <section
    id="contact"
    data-scroll-section
    class="scroll-section relative px-5 py-24 sm:py-32"
  >
    <div class="glass-section relative z-10 mx-auto max-w-6xl p-5 sm:p-8 lg:p-10">
      <SectionHeading tag="// contact — EOF" title="Start a conversation" />

      <div
        v-reveal="{ type: 'zoom' }"
        class="liquid-border glass-strong mx-auto max-w-2xl rounded-[2rem] border border-white/15 bg-slate-950/55 p-8 text-center shadow-glass-lg backdrop-blur-md sm:p-12"
      >
        <p class="text-base leading-relaxed text-slate-300">
          {{ site.contact?.intro || 'Have a project in mind or want to collaborate? Reach out by email anytime.' }}
        </p>

        <a
          :href="`mailto:${site.email}`"
          class="mt-8 inline-block font-mono text-lg font-medium text-slate-200 underline-offset-4 transition hover:text-emerald-300 hover:underline sm:text-xl"
        >
          {{ site.email }}
        </a>

        <div class="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a
            :href="`mailto:${site.email}`"
            class="nav-cta inline-flex min-h-[44px] items-center justify-center px-6 py-3"
          >
            Email me
          </a>
          <button
            type="button"
            class="inline-flex min-h-[44px] items-center justify-center rounded-xl border border-white/25 bg-white/10 px-6 py-3 font-mono text-xs font-semibold uppercase tracking-wider text-slate-100 transition hover:bg-white/15"
            @click="copyEmail"
          >
            {{ copied ? 'Copied ✓' : 'Copy email' }}
          </button>
        </div>

        <div
          v-if="site.github || site.linkedin"
          class="mt-10 flex flex-wrap items-center justify-center gap-6 border-t border-white/10 pt-8 text-sm font-medium"
        >
          <a
            v-if="site.github"
            :href="site.github"
            target="_blank"
            rel="noopener noreferrer"
            class="font-mono text-slate-300 transition hover:text-emerald-400"
          >
            GitHub
          </a>
          <span v-if="site.github && site.linkedin" class="text-slate-600">·</span>
          <a
            v-if="site.linkedin"
            :href="site.linkedin"
            target="_blank"
            rel="noopener noreferrer"
            class="font-mono text-slate-300 transition hover:text-emerald-400"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </div>
  </section>
</template>