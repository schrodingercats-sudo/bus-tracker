export enum Screen {
  HOME = 'HOME',
  TRACK = 'TRACK',
  PROFILE = 'PROFILE',
  NOTIFICATIONS = 'NOTIFICATIONS',
  BUS_DETAILS = 'BUS_DETAILS',
  PERSONAL_INFO = 'PERSONAL_INFO',
  HELP_SUPPORT = 'HELP_SUPPORT'
}

export interface Student {
  id: string;
  name: string;
  avatarUrl: string;
}

export interface BusMetrics {
  dropsLeft: number;
  totalTime: string;
  distance: string;
  eta: string;
}