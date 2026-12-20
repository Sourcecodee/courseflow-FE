import type { ReactNode, SVGProps } from 'react';

/* A small, custom line-icon set. Slightly uneven strokes and rounded ends give
   the icons an editorial feel rather than the familiar UI-kit look. */

export interface IconProps extends Omit<SVGProps<SVGSVGElement>, 'children'> {
  size?: number | string;
  strokeWidth?: number;
}

function Icon({ children, size = 20, strokeWidth = 1.55, ...props }: IconProps & { children: ReactNode }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      {children}
    </svg>
  );
}

export type IconComponent = (props: IconProps) => JSX.Element;
export type LucideIcon = IconComponent;

const make = (paths: ReactNode): IconComponent => (props) => <Icon {...props}>{paths}</Icon>;

/* Arrows & navigation */
export const ArrowLeft = make(<><path d="M19.2 12H4.8" /><path d="m10.5 6.2-5.7 5.8 5.7 5.9" /></>);
export const ArrowRight = make(<><path d="M4.8 12h14.4" /><path d="m13.4 6.2 5.8 5.8-5.8 5.9" /></>);
export const ArrowUpRight = make(<><path d="M6.4 17.6 17.8 6.2" /><path d="M10.4 6.2h7.4v7.4" /></>);
export const ArrowDownRight = make(<><path d="M6.4 6.4 17.8 17.8" /><path d="M10.6 17.8h7.2v-7.2" /></>);
export const ChevronDown = make(<path d="m5.8 9.4 6.2 6 6.2-6" />);
export const ChevronLeft = make(<path d="m14.6 5.8-6 6.2 6 6.2" />);
export const ChevronRight = make(<path d="m9.4 5.8 6 6.2-6 6.2" />);
export const Compass = make(<><circle cx="12" cy="12" r="9" /><path d="m15.6 8.4-2.3 4.9-4.9 2.3 2.3-4.9z" /></>);
export const Menu = make(<><path d="M3.5 7h17" /><path d="M3.5 12h13" /><path d="M3.5 17h16" /></>);
export const MoreHorizontal = make(<><circle cx="5.5" cy="12" r="1" fill="currentColor" stroke="none" /><circle cx="12" cy="12" r="1" fill="currentColor" stroke="none" /><circle cx="18.5" cy="12" r="1" fill="currentColor" stroke="none" /></>);
export const GripVertical = make(<><circle cx="9" cy="6" r=".9" fill="currentColor" stroke="none" /><circle cx="15" cy="6" r=".9" fill="currentColor" stroke="none" /><circle cx="9" cy="12" r=".9" fill="currentColor" stroke="none" /><circle cx="15" cy="12" r=".9" fill="currentColor" stroke="none" /><circle cx="9" cy="18" r=".9" fill="currentColor" stroke="none" /><circle cx="15" cy="18" r=".9" fill="currentColor" stroke="none" /></>);
export const ExternalLink = make(<><path d="M13.5 5.5H18v4.5" /><path d="m18 5.5-7.8 7.8" /><path d="M17.5 14v3.5a2 2 0 0 1-2 2H6.5a2 2 0 0 1-2-2V8.5a2 2 0 0 1 2-2H10" /></>);
export const LogOut = make(<><path d="M14 5.5h3.5a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H14" /><path d="M11 8.5 7.5 12 11 15.5" /><path d="M7.5 12H17" /></>);

/* Actions */
export const Plus = make(<><path d="M12 5v14" /><path d="M5 12h14" /></>);
export const X = make(<><path d="m6 6 12 12" /><path d="M18 6 6 18" /></>);
export const Check = make(<path d="m4.5 12.5 5 5 10-11" />);
export const Search = make(<><circle cx="10.8" cy="10.8" r="6.3" /><path d="m15.6 15.6 4.4 4.4" /></>);
export const Filter = make(<><path d="M3.5 6h17" /><path d="M6.5 12h11" /><path d="M10 18h4" /></>);
export const SlidersHorizontal = make(<><path d="M4 7h16" /><circle cx="9" cy="7" r="2" fill="currentColor" stroke="none" /><path d="M4 17h16" /><circle cx="15" cy="17" r="2" fill="currentColor" stroke="none" /></>);
export const Settings = make(<><circle cx="12" cy="12" r="3" /><path d="M12 3.5v2.2M12 18.3v2.2M4.9 7.8l1.9 1.1M17.2 15.1l1.9 1.1M4.9 16.2l1.9-1.1M17.2 8.9l1.9-1.1" /></>);
export const Edit3 = make(<><path d="m4 16 .9-3.7L15.4 2.9a2 2 0 0 1 2.8 2.8L7.7 15.2 4 16Z" /><path d="m4 16 3.7-.9" /></>);
export const Pencil = make(<><path d="m5 19 1-4.2L16.2 4.6a1.9 1.9 0 0 1 2.7 2.7L8.7 17.5 5 19Z" /><path d="M14.3 6.5 17.9 10" /></>);
export const Trash2 = make(<><path d="M4.5 7h15" /><path d="M9 7V4.5h6V7" /><path d="M6.5 7l.8 12a1.5 1.5 0 0 0 1.5 1.4h6.4a1.5 1.5 0 0 0 1.5-1.4l.8-12" /><path d="M10.5 11v5.5M13.5 11v5.5" /></>);
export const Copy = make(<><rect x="8.5" y="8.5" width="11" height="11" rx="2" /><path d="M15.5 5.5H6a2 2 0 0 0-2 2v9.5" /></>);
export const Save = make(<><path d="M5 4.5h11L19.5 8v11a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V5.5a1 1 0 0 1 1-1Z" /><path d="M8 4.5v5h8v-5" /><path d="M8 19.5v-6h8v6" /></>);
export const Download = make(<><path d="M12 4v11" /><path d="m7.5 10.5 4.5 4.5 4.5-4.5" /><path d="M5 19h14" /></>);
export const Send = make(<><path d="M20 4 3.8 10.4l6 2.7 2.7 6z" /><path d="M9.8 13.1 20 4" /></>);
export const Share2 = make(<><circle cx="18" cy="5.5" r="2.3" /><circle cx="6" cy="12" r="2.3" /><circle cx="18" cy="18.5" r="2.3" /><path d="m8.2 10.9 7.6-4.3M8.2 13.1l7.6 4.3" /></>);
export const RotateCcw = make(<><path d="M4.5 11a7.7 7.7 0 1 1 2.2 6" /><path d="M4.5 5.5V11H10" /></>);
export const Filter2 = make(<><path d="M4 6h16M4 12h10M4 18h6" /></>);

/* Status & feedback */
export const AlertCircle = make(<><circle cx="12" cy="12" r="8.5" /><path d="M12 7.8v5" /><circle cx="12" cy="16.2" r=".9" fill="currentColor" stroke="none" /></>);
export const AlertTriangle = make(<><path d="M12 3.8 21 19.3H3z" /><path d="M12 9.5v4.5" /><circle cx="12" cy="16.7" r=".9" fill="currentColor" stroke="none" /></>);
export const Info = make(<><circle cx="12" cy="12" r="8.5" /><path d="M12 11v5.5" /><circle cx="12" cy="7.8" r=".9" fill="currentColor" stroke="none" /></>);
export const CheckCircle2 = make(<><circle cx="12" cy="12" r="8.5" /><path d="m8.3 12.2 2.6 2.6 4.9-5.4" /></>);
export const BadgeCheck = make(<><path d="M12 3.2 14 5l2.6-.3.8 2.5 2.2 1.4-.6 2.6.6 2.6-2.2 1.4-.8 2.5-2.6-.3-2 1.8-2-1.8-2.6.3-.8-2.5-2.2-1.4.6-2.6-.6-2.6 2.2-1.4.8-2.5 2.6.3z" /><path d="m9.2 12.2 2 2 3.7-4" /></>);
export const Loader2 = make(<><path d="M19 12a7 7 0 1 1-7-7" /></>);
export const Sparkles = make(<><path d="m12 3 1.7 4.6L18.5 9l-4.8 1.4L12 15l-1.7-4.6L5.5 9l4.8-1.4z" /><path d="m18.5 15 .8 2.1 2.2.7-2.2.7-.8 2.1-.8-2.1-2.2-.7 2.2-.7z" /></>);
export const Trophy = make(<><path d="M7.5 4h9v6a4.5 4.5 0 0 1-9 0z" /><path d="M7.5 6H5v2a3 3 0 0 0 3 3M16.5 6H19v2a3 3 0 0 1-3 3" /><path d="M12 14.5V18M9 20h6M8.5 18h7" /></>);
export const Award = make(<><circle cx="12" cy="9" r="5.5" /><path d="m8.5 13.5-1.6 7L12 18l5.1 2.5-1.6-7" /><path d="m10.2 9 1.3 1.3 2.5-2.7" /></>);
export const Medal = make(<><circle cx="12" cy="14" r="5" /><path d="m8.5 9.5-2-6h3l2.5 4M15.5 9.5l2-6h-3L12 7.5" /><path d="m10.5 14 1.2 1.2 2.2-2.4" /></>);

/* Content & learning */
export const BookOpen = make(<><path d="M12 6.2c-2.3-1.6-5-1.9-8-1.2v12c3-.7 5.7-.4 8 1.2 2.3-1.6 5-1.9 8-1.2v-12c-3-.7-5.7-.4-8 1.2Z" /><path d="M12 6.2v12" /></>);
export const GraduationCap = make(<><path d="M2.8 9.2 12 5l9.2 4.2L12 13.4z" /><path d="M6.5 11v4.8c0 1.6 2.5 2.8 5.5 2.8s5.5-1.2 5.5-2.8V11" /><path d="M21.2 9.2v5" /></>);
export const FileText = make(<><path d="M6 3.5h8L19 8v12.5H6a1.5 1.5 0 0 1-1.5-1.5V5A1.5 1.5 0 0 1 6 3.5Z" /><path d="M14 3.5V8h5" /><path d="M8 12h8M8 15.5h8M8 19h5" /></>);
export const ClipboardList = make(<><rect x="5" y="5" width="14" height="16" rx="2" /><path d="M9 5V3.5h6V5" /><path d="M9 10h6M9 13.5h6M9 17h3.5" /></>);
export const ListChecks = make(<><path d="M4 6h.01M4 12h.01M4 18h.01" /><path d="M8 6h12M8 12h12M8 18h12" /></>);
export const List = make(<><path d="M4 6h16M4 12h16M4 18h16" /></>);
export const CircleHelp = make(<><circle cx="12" cy="12" r="8.5" /><path d="M9.8 9.3a2.4 2.4 0 0 1 4.6.8c0 1.7-2.4 2-2.4 3.6" /><circle cx="12" cy="17" r=".9" fill="currentColor" stroke="none" /></>);
export const Play = make(<path d="M8.5 5.6 18.5 12l-10 6.4z" />);
export const PlayCircle = make(<><circle cx="12" cy="12" r="8.5" /><path d="m10.3 8.5 5 3.5-5 3.5z" /></>);
export const Clock = make(<><circle cx="12" cy="12" r="8.5" /><path d="M12 7v5.3l3.5 2" /></>);
export const CalendarDays = make(<><rect x="3.5" y="5.5" width="17" height="15" rx="2" /><path d="M3.5 10h17M8 3.5v4M16 3.5v4" /><circle cx="8" cy="14" r=".8" fill="currentColor" stroke="none" /><circle cx="12" cy="14" r=".8" fill="currentColor" stroke="none" /></>);
export const BarChart3 = make(<><path d="M4 20V4M4 20h16" /><path d="M8 17v-5M12.5 17V8M17 17v-8" /></>);
export const Grid2X2 = make(<><rect x="4" y="4" width="7" height="7" rx="1" /><rect x="13" y="4" width="7" height="7" rx="1" /><rect x="4" y="13" width="7" height="7" rx="1" /><rect x="13" y="13" width="7" height="7" rx="1" /></>);
export const Inbox = make(<><path d="M3.5 13.5h4l1.5 3h6l1.5-3h4" /><path d="M5.5 5h13l2 8.5v4a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2v-4z" /></>);
export const ScrollText = make(<><path d="M7 4.5h11a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H7a2.5 2.5 0 0 1-2.5-2.5V7A2.5 2.5 0 0 1 7 4.5Z" /><path d="M9 9h8M9 12.5h8M9 16h5" /></>);
export const Palette = make(<><path d="M12 3.5a8.5 8.5 0 0 0 0 17c1.3 0 2-1 2-2 0-1.5-1-1.8-1-3 0-1.2.9-2 2.2-2H18a3.5 3.5 0 0 0 3.5-3.5C21.5 7 17.3 3.5 12 3.5Z" /><circle cx="8" cy="9" r="1" fill="currentColor" stroke="none" /><circle cx="12" cy="7" r="1" fill="currentColor" stroke="none" /><circle cx="16" cy="9" r="1" fill="currentColor" stroke="none" /></>);
export const Infinity = make(<path d="M6.5 9a3 3 0 1 0 0 6c2.5 0 3.6-6 5.5-6s3 6 5.5 6a3 3 0 1 0 0-6c-2.5 0-3.6 6-5.5 6S9 9 6.5 9Z" />);
export const Globe2 = make(<><circle cx="12" cy="12" r="8.5" /><path d="M3.5 12h17M12 3.5c2.2 2.4 3.3 5.3 3.3 8.5S14.2 18.1 12 20.5c-2.2-2.4-3.3-5.3-3.3-8.5S9.8 5.9 12 3.5Z" /></>);
export const Camera = make(<><path d="M4 8.5h3l1.5-2h7L17 8.5h3a1 1 0 0 1 1 1v8.5a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9.5a1 1 0 0 1 1-1Z" /><circle cx="12" cy="13.5" r="3.2" /></>);

/* Objects & UI */
export const Bell = make(<><path d="M6.5 16.5h11l-1.2-2.2v-4a4.3 4.3 0 0 0-8.6 0v4z" /><path d="M10.2 19a2 2 0 0 0 3.6 0" /></>);
export const Mail = make(<><rect x="3" y="5.5" width="18" height="13" rx="2" /><path d="m4 7 8 6 8-6" /></>);
export const Lock = make(<><rect x="5" y="10.5" width="14" height="10" rx="2" /><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5" /><circle cx="12" cy="15.3" r="1" fill="currentColor" stroke="none" /></>);
export const KeyRound = make(<><circle cx="8" cy="9.5" r="3.5" /><path d="m10.5 12 7.5 7.5M16 16l2-2M14 18l2-2" /></>);
export const Eye = make(<><path d="M2.5 12S6 6.5 12 6.5 21.5 12 21.5 12 18 17.5 12 17.5 2.5 12 2.5 12Z" /><circle cx="12" cy="12" r="2.8" /></>);
export const EyeOff = make(<><path d="M4 4l16 16" /><path d="M9.5 7.2A9.6 9.6 0 0 1 12 6.5c6 0 9.5 5.5 9.5 5.5a15 15 0 0 1-2.4 2.7M6.2 8.4A15 15 0 0 0 2.5 12S6 17.5 12 17.5c1 0 1.9-.2 2.8-.5" /><path d="M10.2 10.2a2.8 2.8 0 0 0 3.6 3.6" /></>);
export const Heart = make(<path d="M12 20s-7.5-4.6-7.5-9.4A4.1 4.1 0 0 1 12 8a4.1 4.1 0 0 1 7.5 2.6C19.5 15.4 12 20 12 20Z" />);
export const User = make(<><circle cx="12" cy="8" r="3.6" /><path d="M5 20c.6-3.4 3.3-5.2 7-5.2s6.4 1.8 7 5.2" /></>);
export const Users = make(<><circle cx="9" cy="8.5" r="3.2" /><path d="M3 19c.5-3 2.8-4.6 6-4.6s5.5 1.6 6 4.6" /><path d="M16 5.8a3.2 3.2 0 0 1 0 6M17.5 14.7c2.2.5 3.4 2 3.5 4.3" /></>);
export const UserCheck = make(<><circle cx="9.5" cy="8" r="3.3" /><path d="M3.5 19c.5-3 2.7-4.6 6-4.6 1.2 0 2.3.3 3.2.8" /><path d="m15 16 2 2 4-4" /></>);
export const UserX = make(<><circle cx="9.5" cy="8" r="3.3" /><path d="M3.5 19c.5-3 2.7-4.6 6-4.6 1.2 0 2.3.3 3.2.8" /><path d="m16 16 5 5M21 16l-5 5" /></>);
export const Shield = make(<path d="M12 3 19 6v6c0 4.3-2.8 7.3-7 9-4.2-1.7-7-4.7-7-9V6z" />);
export const ShieldCheck = make(<><path d="M12 3 19 6v6c0 4.3-2.8 7.3-7 9-4.2-1.7-7-4.7-7-9V6z" /><path d="m9 12 2.2 2.2L15.5 10" /></>);
export const MapPin = make(<><path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 0 1 14 0Z" /><circle cx="12" cy="10" r="2.4" /></>);
export const DollarSign = make(<><path d="M12 3.5v17" /><path d="M16.5 7.5c-1-1.4-2.6-2-4.5-2-2.2 0-3.8 1-3.8 2.8 0 4.2 8.6 1.7 8.6 6 0 1.9-1.8 3-4.3 3-2 0-3.7-.7-4.7-2.1" /></>);
export const TrendingUp = make(<><path d="m3.5 16.5 5.5-5.5 4 4 7.5-8" /><path d="M15.5 7h5v5" /></>);
export const Activity = make(<path d="M2.5 12h4l3-7 5 14 3-7h4" />);
export const Monitor = make(<><rect x="3" y="4.5" width="18" height="12" rx="2" /><path d="M8 20h8M12 16.5V20" /></>);
export const Smartphone = make(<><rect x="7" y="2.5" width="10" height="19" rx="2" /><path d="M10.5 5.5h3M11 18.5h2" /></>);
export const Sun = make(<><circle cx="12" cy="12" r="4" /><path d="M12 2.5v2M12 19.5v2M4.2 4.2l1.5 1.5M18.3 18.3l1.5 1.5M2.5 12h2M19.5 12h2M4.2 19.8l1.5-1.5M18.3 5.7l1.5-1.5" /></>);
export const Moon = make(<path d="M20 14.5A8.5 8.5 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5Z" />);

/* Subject marks & remaining interface symbols */
export const Code2 = make(<><path d="m8.5 8-4 4 4 4M15.5 8l4 4-4 4" /><path d="m13.5 5-3 14" /></>);
export const Braces = make(<><path d="M9 4.5c-2.6 0-2.6 2.3-2.6 4.1 0 1.6-.7 2.4-2.4 2.4 1.7 0 2.4.8 2.4 2.4 0 1.8 0 4.1 2.6 4.1M15 4.5c2.6 0 2.6 2.3 2.6 4.1 0 1.6.7 2.4 2.4 2.4-1.7 0-2.4.8-2.4 2.4 0 1.8 0 4.1-2.6 4.1" /></>);
export const ChartNoAxesCombined = make(<><path d="M4 19V5M4 19h16" /><path d="m6 15 4.5-5 3.5 3 5-7" /><path d="M15.5 6h3.5v3.5" /></>);
export const LayoutDashboard = make(<><rect x="3.5" y="3.5" width="7" height="7" rx="1.4" /><rect x="13.5" y="3.5" width="7" height="4.5" rx="1.4" /><rect x="13.5" y="10.5" width="7" height="10" rx="1.4" /><rect x="3.5" y="13" width="7" height="7.5" rx="1.4" /></>);
export const Cloud = make(<path d="M7 18.5h10.2a3.8 3.8 0 0 0 .4-7.6 5.7 5.7 0 0 0-10.9-1.2A4.4 4.4 0 0 0 7 18.5Z" />);
export const Box = make(<><path d="m12 3 8 4.5v9L12 21l-8-4.5v-9z" /><path d="m4 7.5 8 4.5 8-4.5M12 12v9" /></>);
export const BriefcaseBusiness = make(<><rect x="3" y="7.5" width="18" height="12" rx="2" /><path d="M9 7.5V5.5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 12.5c5 3 10 3 18 0" /></>);
export const Megaphone = make(<><path d="M4 10v4a2 2 0 0 0 2 2h2l2 4h3l-2-4h1l8 4V6l-8 4H6a2 2 0 0 0-2 2Z" /><path d="M19 9.5a4 4 0 0 1 0 5" /></>);
export const PenLine = make(<><path d="m4 20 1.2-4.5L16.6 4.1a2 2 0 0 1 2.8 2.8L8 18.3 4 20Z" /><path d="M14.5 6.2 17.8 9.5" /></>);
export const BrainCircuit = make(<><path d="M12 5.5a3 3 0 0 0-5.6-1.3A3 3 0 0 0 4 8a3 3 0 0 0 .7 4.8A3 3 0 0 0 6 18a3 3 0 0 0 6 1.5z" /><path d="M12 5.5a3 3 0 0 1 5.6-1.3A3 3 0 0 1 20 8a3 3 0 0 1-.7 4.8A3 3 0 0 1 18 18a3 3 0 0 1-6 1.5z" /><path d="M12 5.5v14M9 10h2M13 10h2" /></>);
export const Pause = make(<><path d="M9 5.5v13M15 5.5v13" /></>);
export const SkipBack = make(<><path d="M18 5.5v13L8 12z" /><path d="M5.5 5.5v13" /></>);
export const SkipForward = make(<><path d="M6 5.5v13L16 12z" /><path d="M18.5 5.5v13" /></>);
export const Volume2 = make(<><path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" /><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11" /></>);
export const VolumeX = make(<><path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" /><path d="m16 10 5 4M21 10l-5 4" /></>);
export const Maximize = make(<><path d="M9 4H4v5M15 4h5v5M20 15v5h-5M4 15v5h5" /></>);
export const Circle = make(<circle cx="12" cy="12" r="8.5" />);
export const MessageSquare = make(<><path d="M20 12a7.5 7.5 0 0 1-8 7.5 9 9 0 0 1-3-.5L4 20l1-4a7 7 0 0 1-1-4A7.5 7.5 0 0 1 12 4.5 7.5 7.5 0 0 1 20 12Z" /></>);
export const StickyNote = make(<><path d="M5 4.5h14v10l-5 5H5z" /><path d="M19 14.5h-5v5" /><path d="M8.5 8.5h7M8.5 12h4" /></>);
export const ListVideo = make(<><path d="M4 6h11M4 12h7M4 18h7" /><path d="m16 10 4 2-4 2z" /></>);
