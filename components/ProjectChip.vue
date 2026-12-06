<script setup lang="ts">
import type { Project } from "~/lib/profile";

defineProps<{ project: Project; label?: string }>();
</script>

<template>
  <Chip
    :label="label ?? project.name"
    :tone="project.tone"
    :icon="project.icon"
    :href="`#work-${project.id}`"
    :preview="project.image"
    :preview-alt="project.alt"
    shine
  />
</template>
