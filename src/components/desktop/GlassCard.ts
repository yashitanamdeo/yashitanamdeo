import { Colors } from '../../design/Colors';
import { Shadows } from '../../design/Shadows';
import { Radius } from '../../design/Radius';

export interface GlassCardProps {
  x: number;
  y: number;
  width: number;
  height: number;
  radius?: number;
  content?: string;
  id?: string;
  accent?: string;
  borderColor?: string;
}

export function GlassCard({
  x,
  y,
  width,
  height,
  radius = Radius.lg,
  content = '',
  id = 'glass-card',
  accent = Colors.dark.accent,
  borderColor = Colors.dark.border
}: GlassCardProps) {
  const shadowId = `${id}-shadow`;
  const fillId = `${id}-fill`;
  const reflectionId = `${id}-reflection`;
  const noiseId = `${id}-noise`;

  return `
<g transform="translate(${x}, ${y})">
  <defs>
    <filter id="${shadowId}" x="-20%" y="-20%" width="140%" height="140%">
      <feDropShadow dx="0" dy="8" stdDeviation="12" flood-color="#000000" flood-opacity="0.28"/>
      <feDropShadow dx="0" dy="24" stdDeviation="26" flood-color="#000000" flood-opacity="0.2"/>
      <feDropShadow dx="0" dy="40" stdDeviation="42" flood-color="#000000" flood-opacity="0.14"/>
    </filter>
    <linearGradient id="${fillId}" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="rgba(255,255,255,0.16)"/>
      <stop offset="100%" stop-color="rgba(255,255,255,0.04)"/>
    </linearGradient>
    <linearGradient id="${reflectionId}" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="rgba(255,255,255,0.8)"/>
      <stop offset="100%" stop-color="rgba(255,255,255,0)"/>
    </linearGradient>
    <filter id="${noiseId}" x="0" y="0" width="100%" height="100%">
      <feTurbulence type="fractalNoise" baseFrequency="0.75" numOctaves="2" result="noise"/>
      <feColorMatrix in="noise" type="matrix" values="1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 0.02 0"/>
    </filter>
  </defs>
  <rect x="0" y="0" width="${width}" height="${height}" rx="${radius}" fill="rgba(9,13,24,0.78)" filter="url(#${shadowId})"/>
  <rect x="0" y="0" width="${width}" height="${height}" rx="${radius}" fill="url(#${fillId})" stroke="${borderColor}" stroke-width="1.2"/>
  <rect x="0" y="0" width="${width}" height="${height}" rx="${radius}" fill="none" stroke="${accent}" stroke-opacity="0.3" stroke-width="1.4"/>
  <rect x="0" y="0" width="${width}" height="${height}" rx="${radius}" fill="url(#${reflectionId})" opacity="0.32"/>
  <rect x="0" y="0" width="${width}" height="${height}" rx="${radius}" fill="rgba(255,255,255,0.04)"/>
  <rect x="0" y="0" width="${width}" height="${height}" rx="${radius}" fill="url(#${noiseId})" opacity="0.32"/>
  ${content}
</g>`;
}
