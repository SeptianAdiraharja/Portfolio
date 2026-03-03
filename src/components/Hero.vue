<script setup>
/**
 * @component HeroSection
 * @description Komponen landing page utama yang menampilkan headline, CTA, dan tech stack.
 * Menggunakan Tailwind CSS untuk styling dan Lucide Vue Next untuk ikon.
 */

import { ArrowRight, Download, Terminal, Sparkles } from "lucide-vue-next";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { HERO_CONTENT } from "@/config/hero"; // Impor data dari config

// Destructuring content untuk penggunaan yang lebih bersih di template
const { badge, title, description, actions, techStack } = HERO_CONTENT;
</script>

<template>
  <section
    class="pt-28 pb-40 bg-background border-b border-border"
    aria-labelledby="hero-title"
  >
    <div class="container px-6 flex flex-col items-center text-center">
      <!-- Badge -->
      <Badge
        variant="outline"
        class="mb-8 px-4 py-1 text-sm font-semibold border-primary/40"
      >
        {{ badge }}
      </Badge>

      <!-- Headline -->
      <h1
        id="hero-title"
        class="max-w-4xl text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-tight mb-8"
      >
        {{ title.main }}
        <span class="block text-primary">
          {{ title.highlight }}
        </span>
      </h1>

      <!-- Description -->
      <p class="max-w-2xl text-lg text-muted-foreground leading-relaxed mb-12">
        {{ description }}
      </p>

      <!-- CTA -->
      <div class="flex flex-col sm:flex-row gap-4">
        <Button size="lg" class="px-8 h-12 font-semibold" asChild>
          <a :href="actions.primary.href">
            {{ actions.primary.label }}
            <ArrowRight class="ml-2 h-4 w-4" />
          </a>
        </Button>

        <Button
          size="lg"
          variant="outline"
          class="px-8 h-12 font-semibold"
          asChild
        >
          <a
            :href="actions.secondary.href"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Download class="mr-2 h-4 w-4" />
            {{ actions.secondary.label }}
          </a>
        </Button>
      </div>

      <!-- Tech Stack -->
      <div class="mt-16 flex flex-wrap justify-center gap-3 max-w-2xl">
        <div
          v-for="tech in techStack"
          :key="tech.name"
          class="px-4 py-2 text-sm font-medium rounded-full border bg-muted"
        >
          {{ tech.name }}
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
/**
 * Mengoptimalkan rendering teks untuk headline yang besar
 */
h1 {
  text-rendering: optimizeLegibility;
}

@keyframes pulse {
  0%,
  100% {
    opacity: 1;
  }
  50% {
    opacity: 0.7;
  }
}

@keyframes gradientMove {
  0% {
    background-position: 0% 50%;
  }
  100% {
    background-position: 100% 50%;
  }
}

.animate-gradient {
  background-size: 200% auto;
  animation: gradientMove 6s linear infinite;
}
</style>
