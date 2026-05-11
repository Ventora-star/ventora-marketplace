import { addPoints, removePoints } from "./points.service.js";

/*
|--------------------------------------------------------------------------
| VALIDAR AVALIAÇÃO
|--------------------------------------------------------------------------
*/
export async function validateReview({ userId, comment, hasImage }) {
  let score = 0;

  // 📏 REGRA 1: tamanho do comentário
  if (comment && comment.length >= 20) {
    score += 1;
  }

  // 🧠 REGRA 2: conteúdo básico (evitar "bom", "legal", etc)
  const lowQualityWords = ["bom", "boa", "legal", "ok", "top"];
  const isLowQuality = lowQualityWords.includes(comment?.toLowerCase());

  if (!isLowQuality) {
    score += 1;
  }

  // 📸 REGRA 3: tem imagem
  if (hasImage) {
    score += 1;
  }

  // 🎯 DECISÃO FINAL
  if (score >= 2) {
    await addPoints({
      userId,
      points: 10,
      reason: "Avaliação relevante"
    });

    return {
      valid: true,
      message: "Avaliação considerada relevante"
    };
  } else {
    await removePoints({
      userId,
      points: 10,
      reason: "Avaliação irrelevante"
    });

    return {
      valid: false,
      message: "Avaliação de baixa qualidade"
    };
  }
}