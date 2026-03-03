<script setup>
import { Mail, Linkedin, Send, Github } from "lucide-vue-next";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const contactInfo = [
  {
    name: "Email",
    value: "septianraharja09.email@gmail.com",
    icon: Mail,
    href: "mailto:septianraharja09@gmail.com",
  },
  {
    name: "Github",
    value: "https://github.com/SeptianAdiraharja",
    icon: Github,
    href: "https://github.com/SeptianAdiraharja",
  },
];
</script>

<template>
  <section id="contact" class="py-28 border-t border-border bg-background">
    <div class="max-w-4xl mx-auto px-6">
      <!-- Heading -->
      <div class="text-center space-y-4 mb-16">
        <h2 class="text-4xl font-bold text-foreground">
          Open to Frontend Opportunities
        </h2>
        <p
          class="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed"
        >
          Saya terbuka untuk posisi
          <strong>Junior Frontend Web Developer</strong>. Jika Anda mencari
          developer yang detail-oriented, memiliki fondasi UI yang kuat, dan
          siap berkembang dalam tim profesional, saya siap berdiskusi lebih
          lanjut.
        </p>
      </div>

      <!-- Contact Cards -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
        <a
          v-for="item in contactInfo"
          :key="item.name"
          :href="item.href"
          target="_blank"
          class="group"
        >
          <Card
            class="h-full border border-border hover:border-primary transition-all hover:shadow-lg bg-card"
          >
            <CardContent
              class="p-8 flex flex-col items-center text-center gap-5"
            >
              <div
                class="p-4 rounded-2xl bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-all"
              >
                <component :is="item.icon" class="h-6 w-6" />
              </div>

              <div>
                <h3 class="font-semibold text-lg text-foreground">
                  {{ item.name }}
                </h3>
                <p class="text-sm text-muted-foreground break-all mt-1">
                  {{ item.value }}
                </p>
              </div>
            </CardContent>
          </Card>
        </a>
      </div>

      <!-- CTA -->
      <div class="mt-16 text-center">
        <Button size="lg" class="px-8 h-12 font-semibold shadow-md" asChild>
          <a href="mailto:septianraharja09@gmail.com">
            Send Professional Inquiry
            <Send class="ml-2 h-4 w-4" />
          </a>
        </Button>
      </div>
    </div>
  </section>
</template>
