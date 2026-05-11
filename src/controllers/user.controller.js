import { createUser } from "../services/user.service.js";

export async function createUserController(req, res) {
  try {
    const user = await createUser(req.body);

    return res.status(201).json(user);
  } catch (error) {
    console.error("Erro no controller:", error);

    return res.status(400).json({
      error: error.message
    });
  }
}