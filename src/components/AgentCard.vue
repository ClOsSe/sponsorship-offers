<template>
  <div
    class="agent-card"
    :class="draggable ? 'is-draggable' : ''"
    :draggable="draggable"
    @dragstart="onDragStart"
    @dragover="onDragOver"
    @drop="onDrop"
  >
    <div class="agent-card__top">
      <div class="agent-card__icon">
        <img :src="`/icons/${agent.icon}`" :alt="agent.title" />
      </div>
      <div>
        <h3 class="agent-card__title">{{ agent.title }}</h3>
      </div>
    </div>

    <p class="agent-card__desc">
      {{ agent.desc }}
    </p>
  </div>
</template>

<script setup lang="ts">
import type { Agent } from "../stores/agents";

const props = defineProps<{
  agent: Agent;
  index: number;
  draggable?: boolean;
}>();

const emit = defineEmits<{
  (e: "move", from: number, to: number): void;
}>();

function onDragStart(e: DragEvent) {
  if (!props.draggable) return;
  e.dataTransfer?.setData("text/plain", String(props.index));
  // e.dataTransfer?.setDragImage?.(e.currentTarget as HTMLElement, 20, 20);
}

function onDragOver(e: DragEvent) {
  if (!props.draggable) return;
  e.preventDefault();
}

function onDrop(e: DragEvent) {
  if (!props.draggable) return;
  e.preventDefault();
  const from = Number(e.dataTransfer?.getData("text/plain"));
  const to = props.index;
  if (Number.isFinite(from) && Number.isFinite(to)) emit("move", from, to);
}
</script>
