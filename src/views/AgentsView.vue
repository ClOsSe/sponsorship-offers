<template>
  <div class="page">
    <div class="container">
      <div class="header">
        <h1 class="title">آفرهای اسپانسریینگ</h1>

        <div class="tabs-wrapper">
          <TabSwitch v-model="tab" />
        </div>
      </div>

      <AgentsGrid
        :agents="store.agents"
        :draggable="tab === 'indirect'"
        @move="store.reorder"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from "vue";
import { useAgentsStore, type TabKey } from "../stores/agents";
import AgentsGrid from "../components/AgentsGrid.vue";
import TabSwitch from "../components/TabSwitch.vue";

const store = useAgentsStore();

const tab = computed<TabKey>({
  get: () => store.activeTab,
  set: (v) => store.setTab(v),
});
</script>
