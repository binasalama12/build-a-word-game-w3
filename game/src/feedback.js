// Feedback messages: every forge attempt, good or bad, explains itself on screen.
export function makeFeedback(kind, text) {
  return { kind, text };
}

export function feedbackColor(kind, colors) {
  if (kind === 'good') return colors.teal;
  if (kind === 'solve') return colors.gold;
  if (kind === 'error') return colors.coral;
  return colors.foamDim;
}
