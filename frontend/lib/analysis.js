export function parseList(value) {
  if (!value) return [];
  if (Array.isArray(value)) return value.map(String).filter(Boolean);
  if (typeof value === 'string') {
    const trimmed = value.trim();
    if (trimmed.startsWith('[') && trimmed.endsWith(']')) {
      try {
        const parsed = JSON.parse(trimmed);
        if (Array.isArray(parsed)) return parsed.map(String).filter(Boolean);
      } catch {
        // Fallback to comma split
      }
    }
    return trimmed
      .split(',')
      .map((s) => s.trim())
      .filter((s) => s.length > 1);
  }
  return [];
}

export function buildMarkdownSummary(result, lists) {
  const pct = Number(result?.overall_match_percentage) || 0;
  const { matched = [], missing = [], extra = [], recs = [] } = lists;
  return [
    `# Resume Match Analysis — ${pct}%`,
    `- Selection Odds: ${result?.selection_probability || 'N/A'}`,
    `- Experience: ${result?.experience_match || 'N/A'}`,
    `- Education: ${result?.education_match || 'N/A'}`,
    result?.salary_competitiveness
      ? `- Compensation: ${result.salary_competitiveness}`
      : '',
    '',
    `## Matched Skills (${matched.length})`,
    matched.map((s) => `- ${s}`).join('\n') || '_None_',
    '',
    `## Missing Gaps (${missing.length})`,
    missing.map((s) => `- ${s}`).join('\n') || '_None_',
    '',
    `## Bonus Skills (${extra.length})`,
    extra.map((s) => `- ${s}`).join('\n') || '_None_',
    '',
    `## Action Roadmap`,
    recs.map((r, i) => `${i + 1}. ${r}`).join('\n') || '_None_',
  ]
    .filter(Boolean)
    .join('\n');
}
