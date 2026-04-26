const CATEGORY_LABELS: Record<string, string> = {
  SMALL: "公共(小)",
  MEDIUM: "公共(中)",
  LARGE: "公共(大)",
  UNIV: "大学",
  SPECIAL: "専門",
  BM: "移動図書館",
};

export function categoryLabel(category: string): string {
  return CATEGORY_LABELS[category] ?? category ?? "図書館";
}

const CATEGORY_BADGE_CLASS: Record<string, string> = {
  SMALL: "bg-emerald-100 text-emerald-800",
  MEDIUM: "bg-emerald-100 text-emerald-800",
  LARGE: "bg-emerald-100 text-emerald-800",
  UNIV: "bg-indigo-100 text-indigo-800",
  SPECIAL: "bg-amber-100 text-amber-800",
  BM: "bg-sky-100 text-sky-800",
};

export function categoryBadgeClass(category: string): string {
  return CATEGORY_BADGE_CLASS[category] ?? "bg-zinc-100 text-zinc-700";
}
