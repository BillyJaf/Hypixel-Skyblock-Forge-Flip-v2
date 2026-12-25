export const getQuickForgeMultiplier = (quickForgeLevel: number): number => {
  const level = Math.max(0, Math.min(20, Math.floor(quickForgeLevel)));
  if (level <= 0) {
    return 1;
  }
  if (level >= 20) {
    return 0.7;
  }
  // HotM Quick Forge: 10% + 0.5% per level (10.5% at lvl 1 .. 19.5% at lvl 19), +10% bonus at lvl 20 (30%)
  const reductionPercent = 10 + 0.5 * level;
  return 1 - reductionPercent / 100;
};

export const getEffectiveForgeSeconds = (
  baseSeconds: number,
  quickForgeLevel: number,
  coleQuickForge: boolean
): number => {
  if (baseSeconds <= 0 || !Number.isFinite(baseSeconds)) {
    return 0;
  }
  const quickForgeMultiplier = getQuickForgeMultiplier(quickForgeLevel);
  const coleMultiplier = coleQuickForge ? 0.75 : 1;
  return baseSeconds * quickForgeMultiplier * coleMultiplier;
};

export const timeVisualiser = (
  numberOfSeconds: number,
  quickForgeLevel: number,
  coleQuickForge: boolean
): string => {
  const totalSeconds = Math.max(
    0,
    Math.round(
      getEffectiveForgeSeconds(numberOfSeconds, quickForgeLevel, coleQuickForge)
    )
  );

  if (totalSeconds === 0) {
    return '0 Seconds';
  }

  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  const parts: string[] = [];
  if (days > 0) {
    parts.push(`${days} ${days === 1 ? 'Day' : 'Days'}`);
  }
  if (hours > 0) {
    parts.push(`${hours} ${hours === 1 ? 'Hour' : 'Hours'}`);
  }
  if (minutes > 0) {
    parts.push(`${minutes} ${minutes === 1 ? 'Minute' : 'Minutes'}`);
  }
  if (seconds > 0) {
    parts.push(`${seconds} ${seconds === 1 ? 'Second' : 'Seconds'}`);
  }

  return parts.join(' ').trim();
};
