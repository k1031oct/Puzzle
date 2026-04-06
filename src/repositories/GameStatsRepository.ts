export interface GameStat {
  gameType: string;
  bestScore: number; // For slide puzzle, this might be bestTime
  bestMoves: number;
}

export class GameStatsRepository {
  private static KEY = 'puzzle_game_stats';

  static getStats(gameType: string): GameStat | null {
    const allStats = this.getAllStats();
    return allStats[gameType] || null;
  }

  static saveStat(gameType: string, score: number, moves: number): void {
    const allStats = this.getAllStats();
    const currentStat = allStats[gameType];

    if (!currentStat || score < currentStat.bestScore || (score === currentStat.bestScore && moves < currentStat.bestMoves)) {
      allStats[gameType] = { gameType, bestScore: score, bestMoves: moves };
      localStorage.setItem(this.KEY, JSON.stringify(allStats));
    }
  }

  private static getAllStats(): Record<string, GameStat> {
    const data = localStorage.getItem(this.KEY);
    return data ? JSON.parse(data) : {};
  }
}
