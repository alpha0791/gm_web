// Types for the entire application

export type TournamentMode = 'solo_br' | 'duo_br' | 'squad_br' | 'cs_4v4';
export type TournamentStatus = 'draft' | 'open' | 'full' | 'ongoing' | 'completed' | 'cancelled';

export interface Tournament {
  id: string;
  title: string;
  banner_url: string | null;
  mode: TournamentMode;
  total_slots: number;
  entry_fee: number;
  prize_pool: number;
  prize_breakdown: Record<string, number>;
  status: TournamentStatus;
  organizer_id: string;
  organizer_name?: string;
  start_time: string;
  registration_deadline: string;
  rules: string;
  room_id: string | null;
  room_password: string | null;
  created_at: string;
  registered_count?: number;
}

export interface SlotRegistration {
  id: string;
  tournament_id: string;
  user_id: string;
  slot_number: number;
  status: 'confirmed' | 'pending' | 'cancelled';
  registered_at: string;
  user?: {
    username: string;
    ff_uid: string;
    avatar_url: string | null;
  };
}

export interface User {
  id: string;
  username: string;
  email: string;
  avatar_url: string | null;
  ff_uid: string | null;
  role: 'player' | 'organizer' | 'admin';
  kills_total: number;
  tournaments_played: number;
  tournaments_won: number;
  created_at: string;
}

export interface MatchResult {
  id: string;
  tournament_id: string;
  user_id: string;
  slot_number: number;
  placement: number;
  kills: number;
  points: number;
  submitted_at: string;
  user?: {
    username: string;
    avatar_url: string | null;
    ff_uid: string;
  };
}

export const SLOT_CONFIG: Record<TournamentMode, { total: number; label: string; gridCols: number }> = {
  solo_br:  { total: 48, label: 'Solo Battle Royale',  gridCols: 6 },
  duo_br:   { total: 24, label: 'Duo Battle Royale',   gridCols: 6 },
  squad_br: { total: 12, label: 'Squad Battle Royale', gridCols: 4 },
  cs_4v4:   { total: 8,  label: '4v4 Clash Squad',     gridCols: 4 },
};

export const MODE_LABELS: Record<TournamentMode, string> = {
  solo_br:  'Solo BR',
  duo_br:   'Duo BR',
  squad_br: 'Squad BR',
  cs_4v4:   '4v4 CS',
};

// Mock data for development (until Supabase is connected)
export const MOCK_TOURNAMENTS: Tournament[] = [
  {
    id: '1',
    title: 'DROPZONE Pro Series #12',
    banner_url: null,
    mode: 'solo_br',
    total_slots: 48,
    entry_fee: 0,
    prize_pool: 5000,
    prize_breakdown: { '1st': 2500, '2nd': 1500, '3rd': 1000 },
    status: 'open',
    organizer_id: 'org1',
    organizer_name: 'DROPZONE Official',
    start_time: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString(),
    registration_deadline: new Date(Date.now() + 1.5 * 24 * 60 * 60 * 1000).toISOString(),
    rules: 'Standard Free Fire rules apply. No emulators. Results based on kill points + placement.',
    room_id: null,
    room_password: null,
    created_at: new Date().toISOString(),
    registered_count: 31,
  },
  {
    id: '2',
    title: 'Weekend Warrior Cup',
    banner_url: null,
    mode: 'solo_br',
    total_slots: 48,
    entry_fee: 0,
    prize_pool: 2000,
    prize_breakdown: { '1st': 1000, '2nd': 600, '3rd': 400 },
    status: 'open',
    organizer_id: 'org1',
    organizer_name: 'DROPZONE Official',
    start_time: new Date(Date.now() + 4 * 24 * 60 * 60 * 1000).toISOString(),
    registration_deadline: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString(),
    rules: 'Standard Free Fire BR. Solo only. Screenshots required for top 10.',
    room_id: null,
    room_password: null,
    created_at: new Date().toISOString(),
    registered_count: 12,
  },
  {
    id: '3',
    title: 'Clash Squad Invitational',
    banner_url: null,
    mode: 'cs_4v4',
    total_slots: 8,
    entry_fee: 0,
    prize_pool: 1000,
    prize_breakdown: { '1st': 700, '2nd': 300 },
    status: 'full',
    organizer_id: 'org1',
    organizer_name: 'DROPZONE Official',
    start_time: new Date(Date.now() + 1 * 24 * 60 * 60 * 1000).toISOString(),
    registration_deadline: new Date(Date.now() + 0.5 * 24 * 60 * 60 * 1000).toISOString(),
    rules: '4v4 Clash Squad. Best of 3. No hacks.',
    room_id: null,
    room_password: null,
    created_at: new Date().toISOString(),
    registered_count: 8,
  },
  {
    id: '4',
    title: 'Squad Showdown Alpha',
    banner_url: null,
    mode: 'squad_br',
    total_slots: 12,
    entry_fee: 0,
    prize_pool: 3000,
    prize_breakdown: { '1st': 1500, '2nd': 1000, '3rd': 500 },
    status: 'open',
    organizer_id: 'org2',
    organizer_name: 'ProGaming India',
    start_time: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString(),
    registration_deadline: new Date(Date.now() + 4 * 24 * 60 * 60 * 1000).toISOString(),
    rules: 'Squad BR — 4 players per slot. Team leaders register. All members must be in the room.',
    room_id: null,
    room_password: null,
    created_at: new Date().toISOString(),
    registered_count: 7,
  },
  {
    id: '5',
    title: 'Night Prowler Solo Cup',
    banner_url: null,
    mode: 'solo_br',
    total_slots: 48,
    entry_fee: 0,
    prize_pool: 1500,
    prize_breakdown: { '1st': 800, '2nd': 450, '3rd': 250 },
    status: 'ongoing',
    organizer_id: 'org2',
    organizer_name: 'ProGaming India',
    start_time: new Date(Date.now() - 30 * 60 * 1000).toISOString(),
    registration_deadline: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
    rules: 'Standard rules apply.',
    room_id: 'ROOM123',
    room_password: null,
    created_at: new Date().toISOString(),
    registered_count: 48,
  },
  {
    id: '6',
    title: 'Duo Deathmatch Qualifier',
    banner_url: null,
    mode: 'duo_br',
    total_slots: 24,
    entry_fee: 0,
    prize_pool: 2500,
    prize_breakdown: { '1st': 1200, '2nd': 800, '3rd': 500 },
    status: 'open',
    organizer_id: 'org1',
    organizer_name: 'DROPZONE Official',
    start_time: new Date(Date.now() + 6 * 24 * 60 * 60 * 1000).toISOString(),
    registration_deadline: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString(),
    rules: 'Duo BR. One slot per duo pair.',
    room_id: null,
    room_password: null,
    created_at: new Date().toISOString(),
    registered_count: 9,
  },
];

// Mock taken slots for tournament #1
export const MOCK_TAKEN_SLOTS: Record<string, number[]> = {
  '1': [1, 3, 5, 7, 9, 11, 13, 15, 17, 19, 21, 23, 25, 27, 29, 31, 33, 35, 37, 39, 41, 43, 45, 47, 2, 4, 6, 8, 10, 12, 14],
  '2': [2, 5, 8, 11, 14],
  '3': [1, 2, 3, 4, 5, 6, 7, 8],
  '4': [1, 3, 5, 7, 9],
  '5': Array.from({ length: 48 }, (_, i) => i + 1),
  '6': [1, 3, 5, 9, 12, 15, 17, 20, 22],
};
