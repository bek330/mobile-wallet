export const calculatePoints = (day: number): number => {
  if (day <= 1) return 2;
  if (day === 2) return 3;

  let prev2 = 2;
  let prev1 = 3;
  let points = 3;

  for (let i = 3; i <= day; i++) {
    const next = prev1 + 0.6 * prev2;
    prev2 = prev1;
    prev1 = next;
    points = next;
  }

  return Math.round(points);
};
