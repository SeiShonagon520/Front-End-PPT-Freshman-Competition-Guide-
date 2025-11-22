export enum SlideType {
  BOOT = 'BOOT',
  ANXIETY = 'ANXIETY',
  TRUTH = 'TRUTH',
  ROLES = 'ROLES',
  CODER = 'CODER',
  PM = 'PM',
  DESIGNER = 'DESIGNER',
  // Future slides
  HARDWARE = 'HARDWARE',
  SOFTWARE = 'SOFTWARE',
  INTEL = 'INTEL',
  TEAMMATE = 'TEAMMATE',
  MAP = 'MAP',
  COMBO = 'COMBO',
  DEFENSE = 'DEFENSE',
  GRAVEYARD = 'GRAVEYARD',
  TIMELINE = 'TIMELINE',
  MENTAL = 'MENTAL',
  DOWNLOAD = 'DOWNLOAD'
}

export interface BubbleItem {
  id: number;
  text: string;
  x: number;
  y: number;
}

export interface RoleCard {
  id: string;
  title: string;
  subtitle: string;
  color: string;
  icon: React.ReactNode;
}
