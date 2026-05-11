import prisma from "../lib/prisma.js";

const ruleService = {
  async createRule(data) {
    const rule = await prisma.rule.create({
      data: {
        name: data.name,
        type: data.type,
        action: data.action,
        points: data.points,
        active: true
      }
    });

    return rule;
  },

  async getRules() {
    return await prisma.rule.findMany({
      where: { active: true }
    });
  }
};

export default ruleService;