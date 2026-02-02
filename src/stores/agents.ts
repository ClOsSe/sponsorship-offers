import { defineStore } from "pinia";

export type TabKey = "indirect" | "direct";

export type Agent = {
  id: string;
  title: string;
  desc: string;
  icon: string; 
};

export const useAgentsStore = defineStore("agents", {
  state: () => ({
    activeTab: "indirect" as TabKey,
    agents: [
      { id: "mind", title: "ماندگاری", desc: "برند در داستان طنز، مثل یک جوک خوب در ذهن می‌ماند.", icon: "brain.png" },
      { id: "audience", title: "غافلگیری مخاطب", desc: "برند خلاقانه و با مزه وارد داستان می‌شود و لبخند مخاطب را جلب می‌کند.", icon: 'surprise.png' },
      { id: "engage", title: "تعامل بیشتر", desc: "اشاره مستقیم، بحث‌برانگیز است و تعامل مخاطبان را افزایش می‌دهد.", icon: "Interaction.png" },
      { id: "emotion", title: "ارتباط احساسی", desc: "حضور در موقعیت طنز حس مثبت و صمیمیت برند را تقویت می‌کند.", icon: "heartbeat.png" },
    ] as Agent[],
  }),
  actions: {
    setTab(tab: TabKey) {
      this.activeTab = tab;
    },
    reorder(fromIndex: number, toIndex: number) {
      if (fromIndex === toIndex) return;

      const list = [...this.agents];
      const moved = list[fromIndex];
      if (!moved) return;

      list.splice(fromIndex, 1);
      list.splice(toIndex, 0, moved);

      this.agents = list;
    }

  },
});
