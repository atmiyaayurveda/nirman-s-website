/** Working title and mascot labels. Change these values only; do not hard-code another name. */
export const siteConfig = {
  siteName: "Nirmaan's Website",
  /** Open until the site name is chosen. Empty means use the plain labels below. */
  mascotName: "",
  mascotGuideLabel: "Mascot Guide",
  helpLabel: "Guide & Help",
  locale: "en",
  timeZone: "Asia/Kolkata",
} as const;

export function mascotDisplayName(): string {
  return siteConfig.mascotName.trim() || siteConfig.mascotGuideLabel;
}

export function pageTitle(section: string): string {
  return `${section} · ${siteConfig.siteName}`;
}
