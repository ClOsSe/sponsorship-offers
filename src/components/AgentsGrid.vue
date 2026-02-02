<template>
  <div class="agents-grid">
    <AgentCard
      v-for="(a, i) in agents"
      :key="a.id"
      :agent="a"
      :index="i"
      :draggable="draggable"
      @move="(from, to) => $emit('move', from, to)"
    />
  </div>
</template>
<script setup lang="ts">
import type { Agent } from "../stores/agents";
import AgentCard from "./AgentCard.vue";

defineProps<{
  agents: Agent[];
  draggable?: boolean;
}>();

defineEmits<{
  (e: "move", from: number, to: number): void;
}>();
</script>
