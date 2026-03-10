const MAX_HEARTS=10;
export function getHeartDisplay(value: number, maxHearts = MAX_HEARTS) {
  const fullHearts = Math.floor(value);
  const hasHalfHeart = value % 1 !== 0;
  const emptyHearts = maxHearts - fullHearts - (hasHalfHeart ? 1 : 0);

  return {
    fullHearts,
    hasHalfHeart,
    emptyHearts,
  };
}