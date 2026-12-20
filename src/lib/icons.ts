import {
  Box, BriefcaseBusiness, Braces, Camera, ChartNoAxesCombined, Cloud, Code2,
  GraduationCap, Megaphone, Palette, PenLine, BrainCircuit,
  type LucideIcon,
} from '@/components/icons';

export const courseIcons: Record<string, LucideIcon> = {
  code: Code2,
  braces: Braces,
  palette: Palette,
  chart: ChartNoAxesCombined,
  cloud: Cloud,
  megaphone: Megaphone,
  camera: Camera,
  brain: BrainCircuit,
  briefcase: BriefcaseBusiness,
  box: Box,
  pen: PenLine,
};

export function getCourseIcon(name: string): LucideIcon {
  return courseIcons[name] ?? GraduationCap;
}
