const PASSIVE_MAP = [
  [/^responsible for /i, 'Led'],
  [/^worked on /i, 'Delivered'],
  [/^involved in /i, 'Contributed directly to'],
  [/^assisted with /i, 'Supported the delivery of'],
  [/^helped (to )?/i, 'Directly supported'],
  [/^part of (the )?/i, 'Played a key role in'],
  [/^supported the /i, 'Enabled'],
  [/^tasked with /i, 'Owned and delivered'],
  [/^managed the /i, 'Owned and drove'],
];

export default function genCV(bullets, target) {
  const lines = bullets
    .split('\n')
    .map(b => b.replace(/^[-*•]\s*/, '').trim())
    .filter(Boolean);

  const tl = target.toLowerCase();
  const themes =
    /product/i.test(tl) ? ['Customer impact over process adherence', 'Data-informed decision making', 'Cross-functional influence without authority'] :
    /business anal|b\.?a\b/i.test(tl) ? ['Requirements ownership from brief to sign-off', 'Stakeholder alignment across technical and business teams', 'Delivery accountability, not just documentation'] :
    /project|delivery|programme/i.test(tl) ? ['On-time, on-scope delivery under real constraints', 'Risk management and early escalation', 'Team leadership and supplier management'] :
    /data/i.test(tl) ? ['Insight that drove a specific business decision', 'Technical rigour paired with commercial awareness', 'Communicating complex findings to non-technical stakeholders'] :
    ['Business impact, not task completion', 'Strategic thinking at the execution level', 'Cross-functional collaboration with measurable outcomes'];

  const rewrites = lines.map(bullet => {
    let imp = bullet;
    let note = '';
    const m = PASSIVE_MAP.find(([rx]) => rx.test(bullet));
    if (m) {
      imp = bullet.replace(m[0], '').trim();
      imp = m[1] + ' ' + imp.charAt(0).toLowerCase() + imp.slice(1);
      note = 'Passive opening replaced. The new verb immediately signals ownership rather than participation.';
    }
    const hasN = /\d+/.test(bullet);
    const hasR = /result|impact|improv|reduc|increas|sav|deliv|achiev|enabl/i.test(bullet);
    if (!hasN && !hasR) {
      imp += ', resulting in [add specific outcome: time saved / cost reduced / stakeholder satisfaction score]';
      note += (note ? ' ' : '') + 'Outcome prompt added: this bullet states an activity with no result. Add a number before applying.';
    } else if (!hasN) {
      imp += ' (~[add approximate metric: %, value, or time])';
      note += (note ? ' ' : '') + 'Quantification prompt added: the impact is implied but not stated. Adding a number significantly increases interview conversion.';
    } else {
      note = note || 'Strong foundation. The rewrite sharpens the opening verb and ensures the outcome leads rather than trails.';
    }
    return 'ORIGINAL:\n   ' + bullet + '\n\nREPOSITIONED:\n   ' + imp + '\n\nWHY IT WORKS:\n   ' + note;
  });

  return (
    rewrites.join('\n\n==========================================\n\n') +
    '\n\n==========================================\n\nKEY THEMES FOR ' + target.toUpperCase() + ' ROLES\nThese 3 themes should run through your entire CV / Resume:\n\n   1. ' + themes[0] + '\n   2. ' + themes[1] + '\n   3. ' + themes[2] +
    '\n\n----------------------------------------------\nHEADLINE SUGGESTION\n   ' + target + ' | [Your core value in 7 words] | [Keyword 1] · [Keyword 2]\n\n   Example:\n   Senior Business Analyst | Bridging strategy and delivery in financial services | Agile · SQL · Stakeholder Management'
  );
}
