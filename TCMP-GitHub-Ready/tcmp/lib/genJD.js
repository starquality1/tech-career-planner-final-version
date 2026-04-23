export default function genJD(jd, bg) {
  const jl = jd.toLowerCase();
  const kws = ['SQL','Python','Power BI','Tableau','Jira','Confluence','Azure','AWS','Salesforce','Excel','BPMN','UML','Agile','Scrum','SAFe','PRINCE2','Kanban','Visio','SharePoint','Snowflake','Figma','Miro','Looker'];
  const found = kws.filter(k => jl.includes(k.toLowerCase()));
  const soft = ['stakeholder management','analytical','communication','leadership','problem solving','collaboration','facilitation','coaching','mentoring','influencing'];
  const sf = soft.filter(k => jl.includes(k));
  const flags = [
    ['wear many hats', 'Role scope is undefined. Ask what this means in practice before progressing.'],
    ['fast-paced', 'Sometimes signals poor planning or high staff turnover. Ask what specifically makes it fast-paced.'],
    ['startup mindset', 'Can imply willingness to work beyond contracted hours without additional pay. Clarify at interview.'],
    ['rockstar', 'Immature hiring language that often signals an absence of structured performance frameworks.'],
    ['family culture', 'Can signal blurred professional boundaries. Probe this carefully at interview stage.'],
    ['competitive salary', 'No salary is stated. This is a deliberate tactic. Request the range before your first interview.'],
  ];
  const ff = flags.filter(([p]) => jl.includes(p));

  let sc = 5;
  if (/salary.{0,30}\d|£\d|\$\d/.test(jd)) sc += 2;
  if (jd.length > 800) sc += 1;
  if (found.length >= 4) sc += 1;
  sc -= ff.length;
  sc = Math.max(1, Math.min(10, sc));

  const sigs = [];
  if (/board|c-suite|exec/i.test(jl)) sigs.push('Board or executive exposure is expected, even if not stated as a formal requirement.');
  if (/line manage|people manage|manage a team/i.test(jl)) sigs.push('People management is implied or expected, possibly absent from the stated requirements.');
  if (/strat/i.test(jl)) sigs.push('Strategic input is expected, not just execution. Task-level candidates will struggle here.');
  if (/self.?starter|autonomy|initiative/i.test(jl)) sigs.push('Low-support environment. You will need to create your own structure and manage upwards without waiting to be asked.');
  if (!sigs.length) sigs.push('This JD reads as broadly written. The actual seniority expectation will likely be clarified at interview stage.');

  const angle =
    (found.includes('SQL') || found.includes('Power BI') || found.includes('Tableau'))
      ? 'Lead with data: open with a specific instance where your analysis directly influenced a business decision. Name the outcome.'
      : /stakeholder/i.test(jl)
      ? 'Lead with influence: demonstrate one case where you managed conflicting stakeholder priorities and achieved a result that satisfied all parties.'
      : /agile|scrum/i.test(jl)
      ? 'Lead with delivery: showcase a sprint, release, or product cycle you owned end-to-end with a quantified outcome.'
      : 'Lead with your most recent high-impact project. State the business problem, your role, and the measurable result in your first two lines.';

  return (
    '1. KEY SKILLS REQUIRED\n' +
    (found.length
      ? found.slice(0, 8).map(s => '   * ' + s).join('\n')
      : '   * No specific technical tools identified.\n   * This may indicate a generalist role or a poorly written specification.') +
    (sf.length ? '\n\n   Soft skills also required:\n' + sf.slice(0, 4).map(s => '   * ' + s.charAt(0).toUpperCase() + s.slice(1)).join('\n') : '') +
    '\n\n----------------------------------------------\n2. HIDDEN EXPECTATIONS\n' +
    sigs.map(s => '   * ' + s).join('\n') +
    '\n   * Heavy emphasis on "collaborative team player" often indicates strong internal politics. Probe the team structure at interview.' +
    '\n\n----------------------------------------------\n3. DEAL-BREAKER GAPS\n   * Candidates who cannot demonstrate quantified outcomes will struggle here. Task-based CVs / Resumes do not convert at this level.\n' +
    (found.includes('SQL') ? '   * SQL or data analysis is likely a hard screen filter. If you have it, lead with it.\n' : '') +
    '   * ' + (bg ? 'If your background in ' + bg + ' does not map to this sector, prepare a narrative for why your skills transfer.' : 'Prepare a specific narrative for why your transferable skills apply to this role before applying.') +
    '\n\n----------------------------------------------\n4. JD QUALITY SCORE: ' + sc + '/10\n   ' +
    (sc >= 7 ? 'Well-written JD. Requirements are specific enough to assess your fit accurately before applying.' : sc >= 5 ? 'Average JD. Some specificity, but key information is missing. Resolve ambiguities at interview.' : 'Low-quality JD. Vague requirements and missing salary information suggest a poorly structured hiring process. Proceed with caution.') +
    (!/salary.{0,30}\d|£\d|\$\d/.test(jd) ? '\n\n   No salary range stated. Request the range before your first interview. Any company that refuses to provide it is telling you something.' : '') +
    '\n\n----------------------------------------------\n5. RED FLAGS\n' +
    (ff.length
      ? ff.map(([p, n]) => '   !! "' + p + '"\n      ' + n).join('\n\n')
      : '   No significant red flags identified in the language used.\n   Always verify culture and progression claims directly at interview regardless.') +
    '\n\n----------------------------------------------\n6. APPLICATION ANGLE\n   ' + angle
  );
}
