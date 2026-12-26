import { motion } from "motion/react";
import type { ComponentType, SVGProps } from "react";
import { useNav, type Screen } from "../nav";
import { HomeIcon, DiscoverIcon, CreateIcon, ProfileIcon } from "./icons/Glyphs";
import { flowMotion } from "../motion";

type TabDef = {
  name: "home" | "discover" | "profile";
  label: string;
  Icon: ComponentType<SVGProps<SVGSVGElement>>;
  center: string;
  nodeId: string;
};

/**
 * 直接对应 Figma `test_function` 节点 582:168。
 * 这里刻意不是四等分居中：原稿对三个普通 Tab 做了 8px 的光学校正，
 * 发布按钮固定在 62.5% 位置。
 */
const TABS: TabDef[] = [
  { name: "home", label: "续流", Icon: HomeIcon, center: "14.360465%", nodeId: "582:169" },
  { name: "discover", label: "找灵感", Icon: DiscoverIcon, center: "39.360465%", nodeId: "582:175" },
  { name: "profile", label: "我的", Icon: ProfileIcon, center: "85.639535%", nodeId: "582:185" },
];

export function BottomNav() {
  const nav = useNav();
  const rootName = nav.stack[0]?.name;

  return (
    <nav
      className="relative z-20 shrink-0 overflow-visible border-t border-black/5 bg-white/95 backdrop-blur"
      style={{ height: 63 }}
      data-node-id="582:168"
    >
      <TabBtn tab={TABS[0]} active={rootName === "home"} />
      <TabBtn tab={TABS[1]} active={rootName === "discover"} />

      <motion.button
        type="button"
        onClick={() => nav.push({ name: "createEntry" })}
        aria-label="创作"
        className="absolute top-[-1px] grid h-16 w-[117px] -translate-x-1/2 place-items-start justify-center"
        style={{ left: "62.5%" }}
        whileTap={{ scale: 0.97 }}
        transition={flowMotion.press}
        data-node-id="582:181"
      >
        <span className="mt-1 grid h-[50px] w-[54px] place-items-center rounded-[17px] bg-[var(--flow-blue)] text-white">
          <CreateIcon aria-hidden="true" width={24} height={24} />
        </span>
      </motion.button>

      <TabBtn tab={TABS[2]} active={rootName === "profile"} />
    </nav>
  );
}

function TabBtn({ tab, active }: { tab: TabDef; active: boolean }) {
  const nav = useNav();

  return (
    <motion.button
      type="button"
      onClick={() => nav.resetTo({ name: tab.name } as Screen)}
      aria-current={active ? "page" : undefined}
      className="absolute top-[6.5px] flex h-[47px] w-16 -translate-x-1/2 flex-col items-center gap-0.5 py-1 text-[10px]"
      style={{
        left: tab.center,
        color: active ? "var(--flow-blue)" : "var(--flow-muted)",
      }}
      animate={{ y: active ? -1 : 0, scale: active ? 1 : 0.96 }}
      whileTap={{ scale: 0.95 }}
      transition={flowMotion.settle}
      data-node-id={tab.nodeId}
    >
      <tab.Icon aria-hidden="true" width={22} height={22} className="shrink-0" />
      <span className="font-medium leading-[15px]">{tab.label}</span>
    </motion.button>
  );
}
