export const SIMULATED_RESPONSES: string[] = [
  "Based on current analyst sentiment, the outlook appears positive with strong fundamentals supporting growth.",
  "Looking at the technical indicators, we're seeing consolidation near key support levels.",
  "The latest earnings data suggests revenue growth is outpacing market expectations.",
  "From a macro perspective, current monetary policy trends favor this sector.",
  "Analyst consensus shows a bullish outlook with price targets averaging 15% upside.",
  "The risk-reward profile looks favorable given current valuations.",
  "Recent institutional buying activity indicates strong smart money confidence.",
  "Comparing to sector peers, the relative valuation appears attractive.",
  "Key catalysts to watch include upcoming product launches and guidance updates.",
  "The technical setup suggests potential for a breakout above resistance.",
];

export function getRandomResponse(): string {
  const index = Math.floor(Math.random() * SIMULATED_RESPONSES.length);
  return SIMULATED_RESPONSES[index];
}
