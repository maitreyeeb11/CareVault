// Hugging Face API should be called from backend
// This file intentionally contains no secrets

export async function analyzeIncident(text) {
  return {
    severity: "Medium",
    confidence: 0.85
  };
}
