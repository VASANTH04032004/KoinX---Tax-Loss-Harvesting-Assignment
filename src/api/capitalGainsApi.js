/**
 * Mock Capital Gains API
 * Returns capital gains data after 800ms delay
 */
export function fetchCapitalGains() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        capitalGains: {
          stcg: { profits: 70200.88, losses: 1548.53 },
          ltcg: { profits: 5020, losses: 3050 },
        },
      });
    }, 800);
  });
}
