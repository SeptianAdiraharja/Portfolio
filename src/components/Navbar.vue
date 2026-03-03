<script setup>
import { ref } from "vue";
import { Github, Menu, X } from "lucide-vue-next";
import { Button } from "@/components/ui/button";

const isMenuOpen = ref(false);

const navLinks = [
  { name: "Home", href: "#" },
  { name: "Projects", href: "#projects" },
  { name: "About", href: "#about" },
  { name: "Contact", href: "#contact" },
];
</script>

<template>
  <nav
    class="sticky top-0 z-50 w-full border-b border-gray-200 bg-white/80 backdrop-blur-md shadow-sm"
  >
    <div class="container mx-auto flex h-16 items-center justify-between px-6">
      <!-- Logo -->
      <a
        href="/"
        class="text-xl font-extrabold tracking-tight transition-all duration-300 hover:scale-105"
      >
        <span class="text-gray-900">Septian</span>
        <span class="text-primary">Adiraharja</span>
      </a>

      <!-- Desktop Menu -->
      <div class="hidden md:flex items-center gap-8">
        <a
          v-for="link in navLinks"
          :key="link.name"
          :href="link.href"
          class="relative text-sm font-medium text-gray-700 transition-all duration-300 hover:text-primary"
        >
          <span
            class="after:absolute after:-bottom-1 after:left-0 after:h-[2px] after:w-0 after:bg-primary after:transition-all after:duration-300 hover:after:w-full"
          >
            {{ link.name }}
          </span>
        </a>

        <!-- Divider -->
        <div class="h-6 w-px bg-gray-300"></div>

        <!-- Github Button -->
        <Button
          variant="outline"
          size="icon"
          class="rounded-full border-gray-300 hover:bg-primary hover:text-white transition-all duration-300"
          asChild
        >
          <a href="https://github.com/username-kamu" target="_blank">
            <Github class="h-4 w-4" />
          </a>
        </Button>
      </div>

      <!-- Mobile Toggle -->
      <div class="md:hidden">
        <Button
          variant="ghost"
          size="icon"
          class="rounded-full"
          @click="isMenuOpen = !isMenuOpen"
        >
          <Menu v-if="!isMenuOpen" class="h-5 w-5" />
          <X v-else class="h-5 w-5" />
        </Button>
      </div>
    </div>

    <!-- Mobile Menu -->
    <transition name="fade-slide">
      <div
        v-if="isMenuOpen"
        class="md:hidden bg-white border-t border-gray-200 px-6 py-6 space-y-6 shadow-lg"
      >
        <a
          v-for="link in navLinks"
          :key="link.name"
          :href="link.href"
          @click="isMenuOpen = false"
          class="block text-base font-medium text-gray-700 transition-all duration-300 hover:text-primary"
        >
          {{ link.name }}
        </a>

        <div class="pt-4 border-t border-gray-200">
          <a
            href="https://github.com/username-kamu"
            target="_blank"
            class="flex items-center gap-2 text-sm text-gray-600 hover:text-primary transition-all"
          >
            <Github class="h-4 w-4" /> My GitHub
          </a>
        </div>
      </div>
    </transition>
  </nav>
</template>

<style>
.fade-slide-enter-active,
.fade-slide-leave-active {
  transition: all 0.25s ease;
}
.fade-slide-enter-from {
  opacity: 0;
  transform: translateY(-10px);
}
.fade-slide-leave-to {
  opacity: 0;
  transform: translateY(-10px);
}
</style>
