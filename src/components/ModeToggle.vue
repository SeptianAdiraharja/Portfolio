<script setup>
import { Moon, Sun } from "lucide-vue-next";
import { Button } from "@/components/ui/button";
import { isDark, toggleDark } from "@/composables/useTheme";
</script>

<template>
  <Button
    variant="ghost"
    size="icon"
    class="rounded-full w-9 h-9"
    @click="toggleDark()"
    aria-label="Ganti Tema"
  >
    <Transition mode="out-in">
      <Sun v-if="isDark" class="h-5 w-5 transition-all text-yellow-500" />
      <Moon v-else class="h-5 w-5 transition-all text-slate-900" />
    </Transition>
  </Button>
</template>

<style scoped>
.v-enter-active,
.v-leave-active {
  transition:
    transform 0.25s ease,
    opacity 0.25s ease;
}
.v-enter-from {
  transform: rotate(90deg);
  opacity: 0;
}
.v-leave-to {
  transform: rotate(-90deg);
  opacity: 0;
}
</style>
