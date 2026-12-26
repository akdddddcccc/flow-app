import type { SVGProps } from "react";

type GlyphProps = SVGProps<SVGSVGElement> & { size?: number | string };

function glyph(name: string) {
  return function Glyph({ size = 24, ...props }: GlyphProps) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
        strokeWidth={1.9} strokeLinecap="round" strokeLinejoin="round"
        aria-hidden="true" focusable="false" {...props}>
        <use href={`#flow-glyph-${name}`} />
      </svg>
    );
  };
}

export const ArrowLeft = /* @__PURE__ */ glyph("ArrowLeft");
export const ArrowRight = /* @__PURE__ */ glyph("ArrowRight");
export const ArrowUpRight = /* @__PURE__ */ glyph("ArrowUpRight");
export const Bell = /* @__PURE__ */ glyph("Bell");
export const Bookmark = /* @__PURE__ */ glyph("Bookmark");
export const Check = /* @__PURE__ */ glyph("Check");
export const CheckCircle2 = /* @__PURE__ */ glyph("CheckCircle2");
export const CheckIcon = /* @__PURE__ */ glyph("CheckIcon");
export const ChevronDownIcon = /* @__PURE__ */ glyph("ChevronDownIcon");
export const ChevronLeft = /* @__PURE__ */ glyph("ChevronLeft");
export const ChevronLeftIcon = /* @__PURE__ */ glyph("ChevronLeftIcon");
export const ChevronRight = /* @__PURE__ */ glyph("ChevronRight");
export const ChevronRightIcon = /* @__PURE__ */ glyph("ChevronRightIcon");
export const ChevronUpIcon = /* @__PURE__ */ glyph("ChevronUpIcon");
export const CircleIcon = /* @__PURE__ */ glyph("CircleIcon");
export const Copy = /* @__PURE__ */ glyph("Copy");
export const FileText = /* @__PURE__ */ glyph("FileText");
export const Flow = /* @__PURE__ */ glyph("Flow");
export const FlowSource = /* @__PURE__ */ glyph("FlowSource");
export const FolderOpen = /* @__PURE__ */ glyph("FolderOpen");
export const Fragment = /* @__PURE__ */ glyph("Fragment");
export const GitBranch = /* @__PURE__ */ glyph("GitBranch");
export const GripVerticalIcon = /* @__PURE__ */ glyph("GripVerticalIcon");
export const Heart = /* @__PURE__ */ glyph("Heart");
export const ImageIcon = /* @__PURE__ */ glyph("ImageIcon");
export const List = /* @__PURE__ */ glyph("List");
export const Locate = /* @__PURE__ */ glyph("Locate");
export const Lock = /* @__PURE__ */ glyph("Lock");
export const Minimize2 = /* @__PURE__ */ glyph("Minimize2");
export const MinusIcon = /* @__PURE__ */ glyph("MinusIcon");
export const MoreHorizontal = /* @__PURE__ */ glyph("MoreHorizontal");
export const MoreHorizontalIcon = /* @__PURE__ */ glyph("MoreHorizontalIcon");
export const Music = /* @__PURE__ */ glyph("Music");
export const Music2 = /* @__PURE__ */ glyph("Music2");
export const Palette = /* @__PURE__ */ glyph("Palette");
export const PanelLeftIcon = /* @__PURE__ */ glyph("PanelLeftIcon");
export const Pause = /* @__PURE__ */ glyph("Pause");
export const PenLine = /* @__PURE__ */ glyph("PenLine");
export const Play = /* @__PURE__ */ glyph("Play");
export const Puzzle = /* @__PURE__ */ glyph("Puzzle");
export const RotateCcw = /* @__PURE__ */ glyph("RotateCcw");
export const RotateCw = /* @__PURE__ */ glyph("RotateCw");
export const Search = /* @__PURE__ */ glyph("Search");
export const SearchIcon = /* @__PURE__ */ glyph("SearchIcon");
export const Send = /* @__PURE__ */ glyph("Send");
export const SkipBack = /* @__PURE__ */ glyph("SkipBack");
export const SkipForward = /* @__PURE__ */ glyph("SkipForward");
export const SlidersHorizontal = /* @__PURE__ */ glyph("SlidersHorizontal");
export const Sparkles = /* @__PURE__ */ glyph("Sparkles");
export const Trash2 = /* @__PURE__ */ glyph("Trash2");
export const TrendingUp = /* @__PURE__ */ glyph("TrendingUp");
export const Type = /* @__PURE__ */ glyph("Type");
export const XIcon = /* @__PURE__ */ glyph("XIcon");
export const X = /* @__PURE__ */ glyph("X");
export const ZoomIn = /* @__PURE__ */ glyph("ZoomIn");
export const ZoomOut = /* @__PURE__ */ glyph("ZoomOut");
export const HomeIcon = glyph("home-icon");
export const DiscoverIcon = glyph("discover-icon");
export const CreateIcon = glyph("create-button");
export const ProfileIcon = glyph("profile-icon");
