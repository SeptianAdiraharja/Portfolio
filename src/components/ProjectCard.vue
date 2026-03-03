<script setup>
import { ExternalLink, Github } from "lucide-vue-next";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

defineProps({
  title: { type: String, required: true },
  description: { type: String, required: true },
  techStack: { type: Array, default: () => [] },
  githubUrl: { type: String, default: "#" },
  liveUrl: { type: String, default: "#" },
  image: { type: String, default: "" },
  category: { type: String, default: "Project" },
});
</script>

<template>
  <Card
    class="group flex flex-col h-full overflow-hidden rounded-2xl border border-border bg-card transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
  >
    <!-- Image -->
    <div class="relative aspect-video w-full overflow-hidden bg-muted">
      <img
        :src="image || 'https://placehold.co/600x400?text=Preview'"
        :alt="title"
        class="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
      />

      <!-- Category -->
      <div class="absolute top-4 left-4">
        <Badge
          class="bg-background/80 backdrop-blur text-xs font-semibold uppercase tracking-wide shadow-sm"
        >
          {{ category }}
        </Badge>
      </div>
    </div>

    <!-- Content -->
    <CardHeader class="pb-3">
      <CardTitle
        class="text-lg font-bold text-foreground transition-colors group-hover:text-primary"
      >
        {{ title }}
      </CardTitle>

      <CardDescription
        class="text-sm text-muted-foreground leading-relaxed line-clamp-3"
      >
        {{ description }}
      </CardDescription>
    </CardHeader>

    <CardContent class="flex-1 pb-4">
      <div class="flex flex-wrap gap-2">
        <Badge
          v-for="tech in techStack"
          :key="tech"
          variant="outline"
          class="text-xs px-2 py-1 rounded-full border-border bg-muted"
        >
          {{ tech }}
        </Badge>
      </div>
    </CardContent>

    <!-- Footer -->
    <CardFooter class="pt-0">
      <Button
        variant="outline"
        class="w-full h-10 rounded-lg font-medium transition-all duration-300 group/btn hover:bg-primary hover:text-white hover:border-primary"
        asChild
      >
        <a :href="githubUrl" target="_blank" rel="noopener noreferrer">
          <Github class="h-4 w-4 mr-2" />
          View Source
          <ExternalLink
            class="h-3 w-3 ml-2 opacity-0 group-hover/btn:opacity-100 group-hover/btn:translate-x-1 transition-all duration-300"
          />
        </a>
      </Button>
      <Button
        variant="default"
        class="w-full h-10 rounded-lg font-medium ml-3"
        asChild
      >
        <a :href="liveUrl" target="_blank"> Live Demo </a>
      </Button>
    </CardFooter>
  </Card>
</template>

<style scoped>
img {
  -webkit-backface-visibility: hidden;
  backface-visibility: hidden;
}
</style>
