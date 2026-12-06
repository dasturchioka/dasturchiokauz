<script setup lang="ts">
import type { Org } from "~/lib/profile";

defineProps<{ org: Org }>();
</script>

<template>
  <Chip :label="org.name" :tone="org.tone" :icon="org.icon" :href="org.url" external />
</template>
