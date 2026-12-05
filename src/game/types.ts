export type Player = { id: number; name: string; color: string; score: number; };
export type Phase = 'setup' | 'playing' | 'hole-complete' | 'round-complete';
export const PLAYER_COLORS = ['#ef626c', '#4b91e2', '#55ad78', '#eab94e'];
export const MAX_STROKES = 8;