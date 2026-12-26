import { useMemo, useState } from "react";
import { ArrowLeft, FileText, ImageIcon, Music2, Pause, Play, Search, X } from "@/app/components/icons/Glyphs";
import { motion } from "motion/react";
import { useFlowStore } from "../../data/store";
import type { Fragment, MediaKind } from "../../data/types";
import { useNav } from "../../nav";
import { fmtTime, usePlayer } from "../../player";
import { flowMotion } from "../../motion";
import { ImageWithFallback } from "../figma/ImageWithFallback";
import { EmptyState } from "../states/States";
import waveformAsset from "../../../assets/content/fragments/xd-audio-waveform.png";

const LIBRARIES: Array<{
  kind: MediaKind;
  title: string;
  description: string;
  Icon: typeof Music2;
}> = [
  { kind: "sound", title: "声音素材库", description: "旋律、节奏、人声与环境采样", Icon: Music2 },
  { kind: "pic", title: "图片素材库", description: "色彩、构图、摄影与视觉片段", Icon: ImageIcon },
  { kind: "text", title: "文字素材库", description: "歌词、短句、故事与未完成的想法", Icon: FileText },
];

export function DiscoverScreen() {
  const { state } = useFlowStore();
  const nav = useNav();

  const counts = useMemo(() => {
    const result: Record<MediaKind, number> = { sound: 0, pic: 0, text: 0 };
    Object.values(state.fragments).forEach((fragment) => result[fragment.media.kind]++);
    return result;
  }, [state.fragments]);

  return (
    <div className="relative flex h-full flex-col overflow-hidden bg-white">
      <header className="shrink-0 px-5 pb-4 pt-5">
        <h1 className="text-[24px] font-bold tracking-[-0.02em]">灵感库</h1>
        <p className="mt-1 text-[12px]" style={{ color: "var(--flow-muted)" }}>先选一种素材，再沉浸地浏览</p>
      </header>

      <div className="min-h-0 flex-1 overflow-y-auto px-5 pb-32">
        <div className="space-y-3">
          {LIBRARIES.map(({ kind, title, description, Icon }) => (
            <motion.button
              key={kind}
              type="button"
              onClick={() => nav.push({ name: "inspirationLibrary", kind })}
              className="flex min-h-[124px] w-full items-center gap-4 rounded-[28px] p-5 text-left"
              style={{ background: "var(--flow-warm)" }}
              whileTap={{ scale: 0.985 }}
              transition={flowMotion.press}
            >
              <span className="grid size-12 shrink-0 place-items-center rounded-full bg-white">
                <Icon size={21} color="var(--flow-blue)" aria-hidden="true" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-[17px] font-semibold">{title}</span>
                <span className="mt-1 block text-[11px] leading-5" style={{ color: "var(--flow-muted)" }}>{description}</span>
              </span>
              <span className="self-start pt-1 text-[11px]" style={{ color: "var(--flow-muted)" }}>{counts[kind]}</span>
            </motion.button>
          ))}
        </div>
      </div>
    </div>
  );
}

export function InspirationLibraryScreen({ kind }: { kind: MediaKind }) {
  const { state } = useFlowStore();
  const nav = useNav();
  const [query, setQuery] = useState("");
  const title = LIBRARIES.find((item) => item.kind === kind)?.title ?? "灵感库";

  const fragments = useMemo(() => {
    const keyword = query.trim().toLowerCase();
    return Object.values(state.fragments)
      .filter((fragment) => fragment.media.kind === kind)
      .filter((fragment) => {
        if (!keyword) return true;
        const author = state.users[fragment.authorId];
        return `${fragment.title} ${fragment.media.text ?? ""} ${author?.name ?? ""}`.toLowerCase().includes(keyword);
      })
      .sort((a, b) => b.createdAt - a.createdAt);
  }, [kind, query, state.fragments, state.users]);

  return (
    <div className="flex h-full flex-col bg-black text-white">
      <header className="shrink-0 px-5 pb-4 pt-4">
        <div className="flex items-center gap-3">
          <button type="button" onClick={nav.back} aria-label="返回灵感库" className="grid size-11 shrink-0 place-items-center rounded-full bg-white/12">
            <ArrowLeft size={21} />
          </button>
          <div className="min-w-0">
            <h1 className="text-[20px] font-semibold">{title}</h1>
            <p className="mt-0.5 text-[10px] text-white/48">{fragments.length} 条素材</p>
          </div>
        </div>

        <label className="mt-4 flex h-12 items-center gap-2 rounded-full border-2 border-white/72 px-4">
          <Search size={17} className="shrink-0 text-white/72" aria-hidden="true" />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="关键词搜索"
            aria-label={`搜索${title}`}
            className="min-w-0 flex-1 bg-transparent text-[13px] text-white outline-none placeholder:text-white/62"
          />
          {query && (
            <button type="button" onClick={() => setQuery("")} aria-label="清空搜索" className="grid size-7 place-items-center rounded-full bg-white/12">
              <X size={14} />
            </button>
          )}
        </label>
      </header>

      <main className="min-h-0 flex-1 overflow-y-auto px-5 pb-10 pt-2">
        {fragments.length === 0 ? (
          <EmptyState title="没有找到相关素材" hint="换一个关键词试试" />
        ) : kind === "sound" ? (
          <SoundLibrary fragments={fragments} />
        ) : kind === "pic" ? (
          <PictureLibrary fragments={fragments} />
        ) : (
          <TextLibrary fragments={fragments} />
        )}
      </main>
    </div>
  );
}

function SoundLibrary({ fragments }: { fragments: Fragment[] }) {
  return <div className="space-y-5">{fragments.map((fragment, index) => <SoundMaterial key={fragment.id} fragment={fragment} featured={index % 3 !== 2} />)}</div>;
}

function SoundMaterial({ fragment, featured }: { fragment: Fragment; featured: boolean }) {
  const { state } = useFlowStore();
  const nav = useNav();
  const { toggle, isCurrent } = usePlayer();
  const author = state.users[fragment.authorId];
  const playing = isCurrent(fragment.id);
  const duration = fragment.media.duration ?? 12;

  return (
    <div
      className={`relative overflow-hidden rounded-[24px] ${featured ? "min-h-[126px] p-4" : "min-h-[104px] px-2 py-3"}`}
      style={{ background: featured ? "rgba(255,255,255,0.28)" : "transparent" }}
    >
      <ImageWithFallback src={waveformAsset} alt="" className="pointer-events-none absolute bottom-4 left-[92px] right-4 h-[54px] w-[calc(100%_-_110px)] object-fill opacity-70" />
      <button
        type="button"
        onClick={() => nav.push({ name: "detail", targetId: fragment.id })}
        className="relative z-10 block max-w-[72%] truncate pl-[72px] text-left text-[14px] font-medium text-white/72"
      >
        {fragment.title}
      </button>
      <button
        type="button"
        aria-label={playing ? `暂停${fragment.title}` : `播放${fragment.title}`}
        onClick={() => toggle({ id: fragment.id, title: fragment.title, subtitle: author?.name, duration })}
        className="absolute bottom-4 left-4 z-20 grid size-14 place-items-center rounded-full bg-white/72 text-black active:scale-[0.97]"
      >
        {playing ? <Pause size={20} fill="black" /> : <Play size={20} fill="black" />}
      </button>
      <span className="absolute bottom-3 right-4 z-10 text-[9px] text-white/36">{fmtTime(duration)}</span>
    </div>
  );
}

function PictureLibrary({ fragments }: { fragments: Fragment[] }) {
  const nav = useNav();
  return (
    <div className="columns-2 gap-3">
      {fragments.map((fragment, index) => (
        <button
          key={fragment.id}
          type="button"
          onClick={() => nav.push({ name: "detail", targetId: fragment.id })}
          aria-label={`查看${fragment.title}`}
          className="mb-3 block w-full break-inside-avoid overflow-hidden rounded-[20px] bg-white/10 active:opacity-80"
        >
          <ImageWithFallback
            src={fragment.media.src ?? ""}
            alt={fragment.title}
            className={`w-full object-cover ${index % 4 === 1 ? "aspect-[4/5]" : index % 4 === 2 ? "aspect-[5/4]" : "aspect-square"}`}
          />
        </button>
      ))}
    </div>
  );
}

function TextLibrary({ fragments }: { fragments: Fragment[] }) {
  const { state } = useFlowStore();
  const nav = useNav();
  return (
    <div className="space-y-3">
      {fragments.map((fragment) => (
        <button
          key={fragment.id}
          type="button"
          onClick={() => nav.push({ name: "detail", targetId: fragment.id })}
          className="w-full rounded-[22px] border border-white/12 bg-white/[0.07] p-4 text-left active:bg-white/10"
        >
          <p className="text-[15px] leading-7 text-white/88">{fragment.media.text}</p>
          <p className="mt-4 text-[10px] text-white/42">{fragment.title} · {state.users[fragment.authorId]?.name}</p>
        </button>
      ))}
    </div>
  );
}
