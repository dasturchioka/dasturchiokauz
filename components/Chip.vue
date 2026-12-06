<script setup lang="ts">
import type { Tone } from "~/lib/profile";

// Inline badge for anything the story highlights: a project, a company, a place, a year.
// Each chip carries its own mark; hovering plays that mark's small motion.
const props = defineProps<{
  label: string;
  tone: Tone;
  icon?: string; // logo image
  glyph?: "pin" | "calendar" | "cap" | "home";
  href?: string;
  external?: boolean;
  preview?: string;
  previewAlt?: string;
  shine?: boolean; // light sweep across the chip, for projects
}>();

const tag = computed(() => (props.href ? "a" : "span"));
const motion = computed(() =>
  props.glyph === "calendar" ? "anim-swing" : props.glyph === "cap" ? "anim-toss" : props.glyph === "pin" ? "anim-drop" : "anim-hop",
);
</script>

<template>
  <component
    :is="tag"
    :href="href"
    :target="href && external ? '_blank' : undefined"
    :rel="href && external ? 'noopener' : undefined"
    :class="['badge', `tone-${tone}`]"
    :data-preview="preview"
    :data-preview-alt="previewAlt"
  >
    <span v-if="shine" class="badge-sweep" aria-hidden="true" />
    <span class="badge-icon" aria-hidden="true">
      <img v-if="icon" :src="icon" alt="" width="14" height="14" :class="['badge-logo', motion]" />
      <svg
        v-else-if="glyph"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
        :class="['badge-glyph', motion]"
      >
        <template v-if="glyph === 'pin'">
          <path d="M20 10c0 4.99-5.54 10.19-7.4 11.8a1 1 0 0 1-1.2 0C9.54 20.19 4 14.99 4 10a8 8 0 0 1 16 0" />
          <circle cx="12" cy="10" r="3" />
        </template>
        <template v-else-if="glyph === 'calendar'">
          <path d="M8 2v3" /><path d="M16 2v3" /><rect x="3" y="3" width="18" height="18" rx="2" /><path d="M3 9h18" />
        </template>
        <template v-else-if="glyph === 'home'">
          <path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8" />
          <path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
        </template>
        <template v-else>
          <path d="M21.42 10.92a1 1 0 0 0-.02-1.84L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.83l8.57 3.91a2 2 0 0 0 1.66 0z" />
          <path d="M22 10v6" /><path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5" />
        </template>
      </svg>
    </span>
    <span :class="{ 'tabular-nums': glyph === 'calendar' }">{{ label }}</span>
  </component>
</template>
