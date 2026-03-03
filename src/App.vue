<script setup>
/**
 * @component AppLayout
 * @description Komponen root yang mengatur layouting, navigasi cerdas,
 * dan pengumpulan data proyek.
 */

import { ref, onMounted, onUnmounted } from "vue";
import { Github, Menu, X, Rocket, LayoutGrid } from "lucide-vue-next";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

// Import Komponen Lokal
import Hero from "./components/Hero.vue";
import ProjectCard from "./components/ProjectCard.vue";
import About from "./components/About.vue";
import Contact from "./components/Contact.vue";
import ModeToggle from "./components/ModeToggle.vue";

// Import Konfigurasi
import { NAV_LINKS, SITE_CONFIG } from "@/config/navigation";
import { PROJECTS_DATA } from "@/config/projects";

// --- State Management ---
const isMenuOpen = ref(false);
const isScrolled = ref(false);

/**
 * Logika penanganan scroll untuk efek glassmorphism pada navbar
 */
const handleScroll = () => {
  isScrolled.value = window.scrollY > 20;
};

const closeMenu = () => {
  isMenuOpen.value = false;
};

onMounted(() => {
  window.addEventListener("scroll", handleScroll);
});

onUnmounted(() => {
  window.removeEventListener("scroll", handleScroll);
});
</script>

<template>
  <div
    class="min-h-screen bg-gradient-to-b from-background via-background to-primary/5 selection:bg-primary/20 selection:text-primary"
  >
    <header
      :class="[
        'sticky top-0 z-50 w-full transition-all duration-500',
        isScrolled
          ? 'border-b border-primary/10 bg-background/70 backdrop-blur-xl py-2 shadow-lg shadow-primary/5'
          : 'bg-transparent py-4',
      ]"
    >
      <div
        class="container flex h-16 items-center justify-between px-6 max-w-7xl mx-auto"
      >
        <a
          href="/"
          class="flex items-center gap-3 group transition-transform active:scale-95"
        >
          <div
            class="h-10 w-10 rounded-xl bg-gradient-to-br from-primary to-primary/70 flex items-center justify-center text-primary-foreground font-bold shadow-lg shadow-primary/20 group-hover:rotate-6 transition-transform"
          >
            {{ SITE_CONFIG.initials }}
          </div>
          <span class="text-xl font-bold tracking-tight hidden sm:block">
            {{ SITE_CONFIG.name.split("P")[0]
            }}<span class="text-primary font-black">Portfolio</span>
          </span>
        </a>

        <nav
          class="hidden md:flex items-center bg-muted/50 p-1.5 rounded-full border border-border/40"
        >
          <a
            v-for="link in NAV_LINKS"
            :key="link.name"
            :href="link.href"
            class="px-5 py-1.5 text-sm font-semibold rounded-full transition-all hover:text-primary relative group"
          >
            {{ link.name }}
            <span
              class="absolute bottom-0 left-1/2 w-0 h-0.5 bg-primary transition-all group-hover:w-1/2 -translate-x-1/2"
            ></span>
          </a>
        </nav>

        <div class="hidden md:flex items-center gap-3">
          <Button variant="ghost" size="icon" class="rounded-full" asChild>
            <a :href="SITE_CONFIG.githubUrl" target="_blank" rel="noopener">
              <Github class="h-5 w-5" />
            </a>
          </Button>
          <Button
            size="sm"
            class="rounded-full font-bold px-6 shadow-lg shadow-primary/20 hover:shadow-primary/40 transition-all"
            asChild
          >
            <a href="#contact">Let's Talk</a>
          </Button>

          <div
            class="container flex h-16 items-center justify-between px-6 max-w-7xl mx-auto"
          >
            <div class="hidden md:flex items-center gap-3">
              <ModeToggle />

              <Button variant="ghost" size="icon" class="rounded-full" asChild>
              </Button>
            </div>
          </div>
        </div>

        <Button
          variant="ghost"
          size="icon"
          class="md:hidden"
          @click="isMenuOpen = !isMenuOpen"
        >
          <component :is="isMenuOpen ? X : Menu" class="h-6 w-6" />
        </Button>
      </div>
    </header>

    <main class="relative overflow-hidden">
      <div class="container max-w-7xl mx-auto px-6">
        <div
          class="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-primary/10 blur-[120px] rounded-full -z-10"
        ></div>
        <Hero />

        <section id="projects" class="py-24 sm:py-32 relative px-6">
          <div
            class="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16"
          >
            <div class="space-y-4">
              <Badge
                variant="secondary"
                class="rounded-full px-4 py-1 border-primary/10"
              >
                <LayoutGrid class="w-3.5 h-3.5 mr-2" /> Portofolio Kerja
              </Badge>
              <h2 class="text-4xl md:text-5xl font-black tracking-tighter">
                Projek <span class="text-primary">Pilihan.</span>
              </h2>
              <p class="text-muted-foreground max-w-md text-lg leading-relaxed">
                Koleksi proyek frontend yang berfokus pada desain responsif,
                komponen reusable, dan pengalaman pengguna yang konsisten.
              </p>
            </div>

            <Button variant="outline" class="group rounded-full border-2">
              <a
                href="https://github.com/SeptianAdiraharja"
                target="_blank"
                rel="noopener noreferrer"
              >
                Lihat Semua di GitHub</a
              >
              <Rocket
                class="ml-2 h-4 w-4 group-hover:-translate-y-1 group-hover:translate-x-1 transition-transform"
              />
            </Button>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <ProjectCard
              v-for="(project, index) in PROJECTS_DATA"
              :key="project.title"
              v-bind="project"
              :data-aos-delay="index * 100"
            />
          </div>
        </section>

        <About class="px-6" />

        <Contact />
      </div>
    </main>

    <footer
      class="border-t border-primary/10 bg-gradient-to-b from-muted/10 to-primary/5 py-16"
    >
      <div
        class="container max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-12 items-center"
      >
        <div class="text-center md:text-left space-y-4">
          <div class="text-lg font-semibold">
            {{ SITE_CONFIG.name }}
          </div>
          <p class="text-muted-foreground text-sm font-medium tracking-wide">
            {{ SITE_CONFIG.copyright }}
          </p>
        </div>
        <div class="flex justify-center md:justify-end gap-6">
          <a
            href="#"
            class="text-sm font-bold hover:text-primary transition-colors"
            >Twitter</a
          >
          <a
            href="#"
            class="text-sm font-bold hover:text-primary transition-colors"
            >LinkedIn</a
          >
          <a
            href="#"
            class="text-sm font-bold hover:text-primary transition-colors"
            >Instagram</a
          >
        </div>
      </div>
    </footer>

    <Transition name="slide-fade">
      <div
        v-if="isMenuOpen"
        class="fixed inset-0 z-[60] bg-background md:hidden p-8 flex flex-col"
      >
        <div class="flex justify-between items-center mb-16">
          <span class="font-black text-2xl tracking-tighter">{{
            SITE_CONFIG.name
          }}</span>
          <Button variant="ghost" size="icon" @click="isMenuOpen = false"
            ><X
          /></Button>
        </div>
        <nav class="flex flex-col gap-8 flex-1 justify-center items-center">
          <a
            v-for="link in NAV_LINKS"
            :key="link.name"
            :href="link.href"
            @click="closeMenu"
            class="text-4xl font-black hover:text-primary transition-all active:scale-90"
          >
            {{ link.name }}
          </a>
        </nav>
      </div>
    </Transition>
  </div>
</template>

<style>
html {
  /* Harus di luar scoped agar terbaca oleh browser di level dokumen */
  scroll-behavior: smooth !important;
}

/* Tambahkan ini agar saat navigasi diklik, judul section tidak tertutup navbar */
:root {
  scroll-padding-top: 5rem;
}
</style>

<style scoped>
/* Transisi Khusus Mobile Menu */
.slide-fade-enter-active,
.slide-fade-leave-active {
  transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
}
.slide-fade-enter-from,
.slide-fade-leave-to {
  transform: translateY(-20px);
  opacity: 0;
}

/* Typography polish */
h1,
h2 {
  text-rendering: optimizeLegibility;
  -webkit-font-smoothing: antialiased;
}
</style>
