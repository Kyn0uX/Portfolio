<script setup>
import { site } from '~/data/site'

const introReady = ref(true)

provide('introReady', introReady)

useHead({
  title: `${site.name} | ${site.title}`,
})
</script>

<template>
  <div class="relative min-h-screen overflow-x-clip bg-aurora">
    <ScrollProgress />
    <AmbientBackground />
    <TheNavbar />
    <main class="relative z-10 min-w-0 overflow-x-clip">
      <HeroSection />
      <AboutSection />
      <SkillsSection />
      <ProjectsSection />
      <CertificatesSection />
      <StackLogSection />
      <ContactSection />
    </main>
    <TheFooter />

    <NuxtRouteAnnouncer />
  </div>
</template>