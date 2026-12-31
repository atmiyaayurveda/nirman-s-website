export type FlameStage = 1 | 2 | 3;

export function flameStage(done: number, total: number): FlameStage {
  if (total <= 0) return 1;
  if (done >= total) return 3;
  if (done * 2 >= total) return 2;
  return 1;
}

export function flameLabel(stage: FlameStage): string {
  if (stage === 3) return "Glowing";
  if (stage === 2) return "Brighter";
  return "Small";
}

export function todayKey(timeZone = "Asia/Kolkata"): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone, year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());
}

export function weekKey(timeZone = "Asia/Kolkata"): string {
  const today = todayKey(timeZone);
  const date = new Date(`${today}T12:00:00+05:30`);
  const day = date.getUTCDay();
  const mondayOffset = day === 0 ? -6 : 1 - day;
  date.setUTCDate(date.getUTCDate() + mondayOffset);
  return date.toISOString().slice(0, 10);
}

export function greetingForHour(hour: number): string {
  if (hour < 12) return "Good morning";
  if (hour < 17) return "Good afternoon";
  return "Good evening";
}
