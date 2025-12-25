
export interface Country {
  name: string;
  alpha3Code: string;
  population: number;
  area: number;
  highest_point: string;
  max_elevation: number;
}

export type MetricType = 'population' | 'area' | 'max_elevation';

export interface TimelineCard extends Country {
  placedBy: 0 | 1 | 2; // 0 for start card (Green), 1 for P1 (Blue), 2 for P2 (Red)
  isWrong?: boolean;
}

export type GameStatus = 'intro' | 'playing' | 'wrong_move' | 'round_over' | 'match_over';

export interface GameState {
  scores: { p1: number; p2: number };
  currentRound: number;
  activePlayer: 1 | 2;
  roundStarter: 1 | 2;
  timeline: TimelineCard[];
  currentCountry: Country | null;
  metric: MetricType;
  status: GameStatus;
  winner: 1 | 2 | 'draw' | null;
}
