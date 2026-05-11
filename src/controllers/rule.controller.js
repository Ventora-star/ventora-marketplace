import prisma from "../lib/prisma.js";

/*
|--------------------------------------------------------------------------
| LISTAR REGRAS
|--------------------------------------------------------------------------
*/
export async function getRules(req, res) {
  try {
    const rules = await prisma.rule.findMany({
      orderBy: {
        createdAt: "desc"
      }
    });

    res.json(rules);
  } catch (error) {
    res.status(500).json({ error: "Erro ao buscar regras" });
  }
}

/*
|--------------------------------------------------------------------------
| CRIAR REGRA
|--------------------------------------------------------------------------
*/
export async function createRule(req, res) {
  try {
    const { name, type, action, points } = req.body;

    const rule = await prisma.rule.create({
      data: {
        name,
        type,
        action,
        points
      }
    });

    res.json(rule);
  } catch (error) {
    res.status(500).json({ error: "Erro ao criar regra" });
  }
}

/*
|--------------------------------------------------------------------------
| ATIVAR / DESATIVAR REGRA
|--------------------------------------------------------------------------
*/
export async function toggleRule(req, res) {
  try {
    const { id } = req.params;

    const rule = await prisma.rule.findUnique({
      where: { id }
    });

    const updated = await prisma.rule.update({
      where: { id },
      data: {
        active: !rule.active
      }
    });

    res.json(updated);
  } catch (error) {
    res.status(500).json({ error: "Erro ao atualizar regra" });
  }
}

/*
|--------------------------------------------------------------------------
| DELETAR REGRA
|--------------------------------------------------------------------------
*/
export async function deleteRule(req, res) {
  try {
    const { id } = req.params;

    await prisma.rule.delete({
      where: { id }
    });

    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: "Erro ao deletar regra" });
  }
}