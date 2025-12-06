export type Team = 'blue' | 'red';

export type GameStatus = 'playing' | 'blue_win' | 'red_win';

export type Language = 'en' | 'ar';

export interface MathQuestion {
  id: string;
  text: string;
  answer: number;
}

export interface GameState {
  ropePosition: number; // Range: -5 (Red Win) to +5 (Blue Win)
  status: GameStatus;
  team1Question: MathQuestion;
  team2Question: MathQuestion;
}

export interface TeamConfig {
  id: Team;
  name: string;
  color: string;
  headerColor: string;
}
