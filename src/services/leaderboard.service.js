import prisma from "../lib/prisma.js";

const leaderboardService = {

  /*
  |--------------------------------------------------------------------------
  | TOP RANKING GLOBAL
  |--------------------------------------------------------------------------
  */
  async getLeaderboard() {

    return await prisma.userRanking.findMany({
      orderBy: {
        points: "desc"
      },

      take: 50,

      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true
          }
        }
      }
    });

  }

};

export default leaderboardService;