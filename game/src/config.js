export const VIEW = { width: 1280, height: 800, ground: 562 };
export const STEP = 1 / 60;
export const CYCLE = { day: 75, night: 50, total: 125 };
export const RECIPES = {
  palisade: { name: 'Palisade', wood: 6, ember: 0, health: 260, description: 'Hold the pack. Repair with wood.' },
  furnace: { name: 'Furnace', wood: 8, ember: 4, health: 140, description: 'A circle of warmth. Keep it fueled.' },
};
export const COLORS = { ink: '#111e26', panel: '#14262c', cream: '#fff1ce', muted: '#acb9ae', mint: '#a8e7ce', ember: '#ffb14e', red: '#ff7863' };
export const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
export const groundAt = x => VIEW.ground + Math.sin(x * 0.007) * 5 + Math.sin(x * 0.019) * 2;
