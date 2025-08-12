export function getRecommendations(userId, productData, historyData) {
  // Hybrid logic (simplified)
  return productData.sort((a, b) => Math.random() - 0.5).slice(0, 5); // mock
}