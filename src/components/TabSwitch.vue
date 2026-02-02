<template>
  <div class="tabs">
    <button
      class="tab"
      :class="modelValue === 'indirect' ? 'active' : ''"
      @click="$emit('update:modelValue', 'indirect')"
      type="button"
    >
      غیر مستقیم
    </button>

    <button
      class="tab"
      :class="modelValue === 'direct' ? 'active' : ''"
      @click="$emit('update:modelValue', 'direct')"
      type="button"
    >
      مستقیم
    </button>
  </div>
</template>

<script setup lang="ts">
import type { TabKey } from "../stores/agents";

defineProps<{ modelValue: TabKey }>();
defineEmits<{ (e: "update:modelValue", v: TabKey): void }>();
</script>
