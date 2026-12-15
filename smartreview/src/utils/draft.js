// Template-based draft. It only restates what the customer picked or typed.
export function buildDraft({ businessName, overall, aspects, ratings, comment }) {
  const lines = [];
  if (overall) lines.push(`My experience at ${businessName} was ${overall.toLowerCase()}.`);
  aspects.forEach(({ key, label }) => {
    if (ratings[key]) lines.push(`${label} was ${ratings[key].toLowerCase()}.`);
  });
  if (comment.trim()) lines.push(comment.trim());
  return lines.join(' ');
}
