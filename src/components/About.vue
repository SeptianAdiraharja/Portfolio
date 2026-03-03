<script setup>
import { Badge } from "@/components/ui/badge";
import { Code2, Terminal, Globe2 } from "lucide-vue-next";

// Memanggil data dari About.js
const iconMap = {
  Globe2,
  Code2,
};
import { ABOUT_CONTENT, skills } from "@/config/About.js";
</script>

<template>
  <section
    id="about"
    class="py-28 border-t border-border bg-background transition-colors duration-500"
  >
    <div class="container mx-auto grid grid-cols-1 lg:grid-cols-12 gap-20 px-6">
      <div class="lg:col-span-7 space-y-8">
        <div
          class="text-sm font-semibold uppercase tracking-wider text-primary"
        >
          {{ ABOUT_CONTENT.badge }}
        </div>

        <h2
          class="text-4xl sm:text-5xl font-bold leading-tight text-foreground tracking-tighter text-balance"
        >
          {{ ABOUT_CONTENT.title.main }}
          <span class="text-primary">{{ ABOUT_CONTENT.title.highlight }}</span>
        </h2>

        <div class="space-y-6 text-lg text-muted-foreground leading-relaxed">
          <p v-for="(para, index) in ABOUT_CONTENT.description" :key="index">
            {{ para }}
          </p>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6">
          <div
            v-for="item in ABOUT_CONTENT.highlights"
            :key="item.title"
            class="p-6 rounded-xl border border-border bg-muted/50 hover:border-primary/30 transition-colors group"
          >
            <component
              :is="iconMap[item.icon]"
              class="h-6 w-6 text-primary mb-3 group-hover:scale-110 transition-transform"
            />
            <div class="text-xl font-semibold text-foreground">
              {{ item.title }}
            </div>
            <div class="text-sm mt-2 text-muted-foreground">
              {{ item.description }}
            </div>
          </div>
        </div>
      </div>

      <div class="lg:col-span-5 space-y-10">
        <div>
          <div
            class="flex items-center gap-2 font-semibold text-lg mb-6 text-foreground"
          >
            <Code2 class="h-5 w-5 text-primary" />
            Core Technology
          </div>

          <div class="flex flex-wrap gap-3">
            <Badge
              v-for="skill in skills.proficient"
              :key="skill.name"
              variant="outline"
              class="px-3 py-1.5 text-sm border-border bg-muted/50 rounded-lg hover:bg-primary/10 hover:border-primary/30 transition-all cursor-default"
            >
              {{ skill.name }}
            </Badge>
          </div>
        </div>

        <div>
          <div
            class="flex items-center gap-2 font-semibold text-lg mb-6 text-foreground"
          >
            <Terminal class="h-5 w-5 text-primary" />
            Currently Exploring
          </div>

          <div class="flex flex-wrap gap-3">
            <Badge
              v-for="skill in skills.exploring"
              :key="skill.name"
              variant="secondary"
              class="px-3 py-1.5 text-sm rounded-lg hover:bg-secondary/80 transition-colors"
            >
              {{ skill.name }}
            </Badge>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
