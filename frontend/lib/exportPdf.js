import { buildLearningRoadmap, getPlaylistForSkill } from './learningResources';

function sanitize(str) {
  return String(str ?? '')
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201C\u201D]/g, '"')
    .replace(/[\u2013\u2014]/g, ' - ')
    .replace(/\u2022/g, '-')
    .replace(/\u2192/g, '->')
    .replace(/[^\x09\x0A\x0D\x20-\x7E]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Generates a crisp, multi-page vector PDF Skill Gap Audit Report
 * matching the clean white, black, blue, and gray design system.
 */
export async function exportAnalysisToPdf(result, lists, meta = {}) {
  if (!result) throw new Error('No analysis result to export.');

  const { jsPDF } = await import('jspdf');
  const doc = new jsPDF({ unit: 'pt', format: 'a4' });

  const pageW = doc.internal.pageSize.getWidth();
  const pageH = doc.internal.pageSize.getHeight();
  const margin = 44;
  const contentW = pageW - margin * 2;
  const footerReserve = 42;

  const colors = {
    ink: [15, 23, 42],        // slate-900
    body: [51, 65, 85],       // slate-700
    muted: [100, 116, 139],   // slate-500
    subtle: [148, 163, 184],  // slate-400
    line: [226, 232, 240],    // slate-200
    surface: [248, 250, 252], // slate-50
    blue: [37, 99, 235],      // blue-600
    blueBg: [239, 246, 255],  // blue-50
    blueLine: [191, 219, 254],// blue-200
    white: [255, 255, 255],
  };

  const {
    matched = [],
    missing = [],
    extra = [],
    strengths = [],
    improvements = [],
    recs = [],
    interview = [],
  } = lists || {};

  const pct = Math.min(Math.max(Number(result?.overall_match_percentage) || 0, 0), 100);
  const totalReq = Math.max(matched.length + missing.length, 1);
  const coveragePct = Math.round((matched.length / totalReq) * 100);
  const fitLabel =
    pct >= 80 ? 'Strong Match' : pct >= 60 ? 'Moderate Match' : 'Needs Work';

  let y = 0;

  const ensureSpace = (needed) => {
    if (y + needed > pageH - footerReserve) {
      doc.addPage();
      y = margin;
    }
  };

  const drawSectionTitle = (label, countText) => {
    ensureSpace(34);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(12);
    doc.setTextColor(...colors.ink);
    doc.text(sanitize(label), margin, y);

    if (countText) {
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(9);
      doc.setTextColor(...colors.muted);
      doc.text(sanitize(countText), pageW - margin, y, { align: 'right' });
    }

    y += 7;
    doc.setDrawColor(...colors.line);
    doc.setLineWidth(0.8);
    doc.line(margin, y, pageW - margin, y);
    y += 14;
  };

  const drawPillGroup = (title, items, style) => {
    ensureSpace(30);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9);
    doc.setTextColor(...colors.muted);
    doc.text(`${sanitize(title).toUpperCase()} (${items.length})`, margin, y);
    y += 12;

    if (!items.length) {
      doc.setFont('helvetica', 'italic');
      doc.setFontSize(9);
      doc.setTextColor(...colors.subtle);
      doc.text('None identified', margin, y);
      y += 16;
      return;
    }

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.5);
    let x = margin;
    const pillH = 19;
    const padX = 9;
    const gap = 6;

    items.forEach((raw) => {
      const text = sanitize(raw);
      const maxW = contentW - padX * 2;
      const clipped =
        doc.getTextWidth(text) > maxW
          ? `${text.slice(0, 48)}...`
          : text;
      const w = Math.min(contentW, doc.getTextWidth(clipped) + padX * 2);

      if (x + w > pageW - margin) {
        x = margin;
        y += pillH + gap;
        ensureSpace(pillH + 10);
      }

      doc.setFillColor(...style.bg);
      doc.setDrawColor(...style.border);
      doc.setLineWidth(0.7);
      doc.roundedRect(x, y - 12, w, pillH, 5, 5, 'FD');

      doc.setTextColor(...style.text);
      doc.text(clipped, x + padX, y + 0.5);
      x += w + gap;
    });

    y += 22;
  };

  const drawNumberedList = (items, badgeBg, badgeText) => {
    items.forEach((raw, idx) => {
      const text = sanitize(raw);
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(9.5);
      const lines = doc.splitTextToSize(text, contentW - 36);
      const boxH = Math.max(26, lines.length * 13.5 + 12);
      ensureSpace(boxH + 8);

      doc.setFillColor(...colors.surface);
      doc.setDrawColor(...colors.line);
      doc.setLineWidth(0.6);
      doc.roundedRect(margin, y - 2, contentW, boxH, 6, 6, 'FD');

      doc.setFillColor(...badgeBg);
      doc.roundedRect(margin + 8, y + 5, 18, 16, 4, 4, 'F');
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(8);
      doc.setTextColor(...badgeText);
      doc.text(String(idx + 1), margin + 17, y + 15.8, { align: 'center' });

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(9.5);
      doc.setTextColor(...colors.body);
      doc.text(lines, margin + 34, y + 14.5);

      y += boxH + 7;
    });
    y += 8;
  };

  // ── Header Banner ──
  doc.setFillColor(...colors.ink);
  doc.rect(0, 0, pageW, 92, 'F');

  // Accent bar at top
  doc.setFillColor(...colors.blue);
  doc.rect(0, 0, pageW, 4, 'F');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(19);
  doc.setTextColor(...colors.white);
  doc.text('Skill Gap Analysis Report', margin, 42);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.setTextColor(203, 213, 225);
  const dateStr = meta?.analyzedAt
    ? new Date(meta.analyzedAt).toLocaleString(undefined, {
        dateStyle: 'medium',
        timeStyle: 'short',
      })
    : new Date().toLocaleDateString();
  const metaParts = ['Resume Matcher AI', dateStr];
  const displayModel = meta?.model === 'openai/gpt-oss-120b' ? 'GPT-OSS 120B' : (meta?.model || 'GPT-OSS 120B');
  const displayDepth = meta?.depth === 'Comprehensive' ? 'Full Audit' : (meta?.depth || 'Full Audit');
  metaParts.push(sanitize(displayModel));
  metaParts.push(sanitize(displayDepth));
  doc.text(metaParts.join('  |  '), margin, 62);

  // Verdict badge top-right
  doc.setFillColor(...colors.blue);
  doc.roundedRect(pageW - margin - 102, 29, 102, 24, 12, 12, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(...colors.white);
  doc.text(sanitize(fitLabel), pageW - margin - 51, 44, { align: 'center' });

  y = 114;

  // ── KPI Summary Row (4 cards) ──
  const cardGap = 10;
  const cardW = (contentW - cardGap * 3) / 4;
  const cardH = 66;
  const kpis = [
    { label: 'OVERALL MATCH', val: `${pct}%`, sub: fitLabel, bar: pct, color: colors.blue },
    { label: 'MATCHED SKILLS', val: String(matched.length), sub: `${coveragePct}% of required`, bar: coveragePct, color: colors.blue },
    { label: 'MISSING GAPS', val: String(missing.length), sub: 'priority to close', bar: Math.round((missing.length / totalReq) * 100), color: colors.ink },
    { label: 'BONUS SKILLS', val: String(extra.length), sub: 'transferable edge', bar: Math.min(100, extra.length * 16), color: colors.subtle },
  ];

  kpis.forEach((kpi, idx) => {
    const cx = margin + idx * (cardW + cardGap);
    doc.setFillColor(...colors.white);
    doc.setDrawColor(...colors.line);
    doc.setLineWidth(0.8);
    doc.roundedRect(cx, y, cardW, cardH, 8, 8, 'FD');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.2);
    doc.setTextColor(...colors.muted);
    doc.text(kpi.label, cx + 11, y + 16);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(19);
    doc.setTextColor(...colors.ink);
    doc.text(kpi.val, cx + 11, y + 38);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.5);
    doc.setTextColor(...colors.muted);
    doc.text(kpi.sub, cx + 11, y + 50);

    // Mini vector progress bar
    const trackW = cardW - 22;
    doc.setFillColor(241, 245, 249);
    doc.roundedRect(cx + 11, y + 55, trackW, 3.5, 2, 2, 'F');
    const fillW = Math.max(3, (trackW * Math.min(100, Math.max(0, kpi.bar))) / 100);
    doc.setFillColor(...kpi.color);
    doc.roundedRect(cx + 11, y + 55, fillW, 3.5, 2, 2, 'F');
  });

  y += cardH + 26;

  // ── Role Assessment ──
  drawSectionTitle('Role Assessment');
  const assessRows = [
    ['Selection Probability', result?.selection_probability || 'Not specified'],
    ['Experience Alignment', result?.experience_match || 'Aligned'],
    ['Education Match', result?.education_match || 'Meets criteria'],
  ];
  if (result?.salary_competitiveness) {
    assessRows.push(['Compensation Benchmark', result.salary_competitiveness]);
  }

  assessRows.forEach(([k, v]) => {
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9.5);
    const lines = doc.splitTextToSize(sanitize(v), contentW - 158);
    const rowH = Math.max(20, lines.length * 13 + 8);
    ensureSpace(rowH + 4);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9);
    doc.setTextColor(...colors.muted);
    doc.text(k, margin, y + 2);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9.5);
    doc.setTextColor(...colors.ink);
    doc.text(lines, margin + 150, y + 2);

    y += rowH - 2;
    doc.setDrawColor(241, 245, 249);
    doc.setLineWidth(0.6);
    doc.line(margin, y - 4, pageW - margin, y - 4);
    y += 4;
  });

  y += 14;

  // ── Skills Breakdown ──
  drawSectionTitle('Skills Breakdown', `${matched.length + missing.length + extra.length} total skills`);
  drawPillGroup('Matched Skills', matched, {
    bg: colors.blueBg,
    border: colors.blueLine,
    text: [30, 58, 138],
  });
  drawPillGroup('Missing Priority Gaps', missing, {
    bg: colors.ink,
    border: colors.ink,
    text: colors.white,
  });
  drawPillGroup('Bonus & Transferable Skills', extra, {
    bg: colors.surface,
    border: colors.line,
    text: colors.body,
  });

  y += 6;

  // ── Strengths ──
  if (strengths.length) {
    drawSectionTitle('Key Strengths', `${strengths.length} items`);
    drawNumberedList(strengths, colors.blueBg, colors.blue);
  }

  // ── Improvement Areas ──
  if (improvements.length) {
    drawSectionTitle('Improvement Areas', `${improvements.length} items`);
    drawNumberedList(improvements, colors.ink, colors.white);
  }

  // ── Action Roadmap ──
  if (recs.length) {
    drawSectionTitle('Prioritized Action Roadmap', `${recs.length} steps`);
    drawNumberedList(recs, colors.blue, colors.white);
  }

  // ── Interview Preparation ──
  if (interview.length) {
    drawSectionTitle('Interview Preparation Prompts', `${interview.length} questions`);
    drawNumberedList(interview, [241, 245, 249], colors.ink);
  }

  // ── Recommended Playlists & Learning Roadmap ──
  if (missing.length) {
    drawSectionTitle('Recommended Learning Playlists', `${missing.length} skill gaps`);
    missing.forEach((skill) => {
      const rec = getPlaylistForSkill(skill);
      const boxH = 44;
      ensureSpace(boxH + 8);

      doc.setFillColor(...colors.surface);
      doc.setDrawColor(...colors.line);
      doc.setLineWidth(0.6);
      doc.roundedRect(margin, y - 2, contentW, boxH, 6, 6, 'FD');

      doc.setFont('helvetica', 'bold');
      doc.setFontSize(9.2);
      doc.setTextColor(...colors.ink);
      doc.text(sanitize(`${rec.skill}  -  ${rec.courseTitle}`), margin + 10, y + 13);

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8.2);
      doc.setTextColor(...colors.blue);
      doc.text(
        sanitize(`${rec.creator}  |  ${rec.level}  |  ${rec.estHours}`),
        margin + 10,
        y + 26
      );

      doc.setTextColor(...colors.muted);
      doc.setFontSize(7.6);
      const plText = 'Open Playlist';
      const docsText = sanitize(rec.docsLabel);
      doc.textWithLink(plText, pageW - margin - doc.getTextWidth(plText) - 10, y + 14, { url: rec.playlistUrl });
      doc.textWithLink(docsText, pageW - margin - doc.getTextWidth(docsText) - 10, y + 27, { url: rec.docsUrl });

      y += boxH + 7;
    });
    y += 8;
  }

  const phases = buildLearningRoadmap(missing, recs);
  if (phases.length) {
    drawSectionTitle('Learning & Evolution Roadmap', `${phases.length} phases`);
    phases.forEach((phase) => {
      ensureSpace(46);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(9.5);
      doc.setTextColor(...colors.blue);
      doc.text(sanitize(`${phase.phase.toUpperCase()}  -  ${phase.title}`), margin, y);
      y += 12;

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8.8);
      doc.setTextColor(...colors.body);
      phase.tasks.forEach((task) => {
        const lines = doc.splitTextToSize(`- ${sanitize(task)}`, contentW - 14);
        ensureSpace(lines.length * 12 + 4);
        doc.text(lines, margin + 8, y);
        y += lines.length * 12 + 2;
      });
      y += 8;
    });
  }

  // ── Add Page Footers ──
  const pageCount = doc.internal.getNumberOfPages();
  for (let i = 1; i <= pageCount; i++) {
    doc.setPage(i);
    doc.setDrawColor(...colors.line);
    doc.setLineWidth(0.6);
    doc.line(margin, pageH - 28, pageW - margin, pageH - 28);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.setTextColor(...colors.subtle);
    doc.text('Generated by Resume Matcher AI  |  Personalized Career Mentor', margin, pageH - 15);
    doc.text(`Page ${i} of ${pageCount}`, pageW - margin, pageH - 15, { align: 'right' });
  }

  const stamp = new Date().toISOString().slice(0, 10);
  doc.save(`skill-gap-report-${stamp}.pdf`);
}
