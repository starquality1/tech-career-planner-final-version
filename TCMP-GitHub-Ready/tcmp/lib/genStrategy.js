export default function genStrategy(p) {
  const {level,ctitle,ttitle,undertitled,gapAmt,region,skills,gaps,redFlags,angle,
         topPriority,recRole,compTypes,passiveBullets,noOutcomes,urgency,hours,minSal,dealBreaker} = p;
  const isUK = !region || region === 'United Kingdom';
  const isSr = level === 'Senior';
  const isMid = level === 'Mid-level';
  const h = parseInt(hours) || 5;
  const hasGap = undertitled === 'yes';
  const cvIssue = passiveBullets === 'yes' || noOutcomes === 'yes';
  const isUrgent = urgency === '1';
  const isMod = urgency === '2';
  const weeklyApps = h <= 3 ? '2-3' : h <= 5 ? '3-5' : '5-7';
  const primRole = recRole || ttitle || ('Senior ' + (ctitle || 'Business Analyst'));
  const salLine = isUK
    ? (minSal
        ? 'Your stated floor: ' + minSal + '. Confirm the market midpoint for ' + primRole + ' in your sector using your Tool 01 output.'
        : 'Based on your Tool 01 output. Research the midpoint for ' + primRole + ' in your location and sector.')
    : 'Use LinkedIn Salary, Glassdoor, and Levels.fyi. Filter by ' + primRole + ' in your city and sector.';
  const compLine = compTypes || (
    topPriority === 'salary' ? 'Fintech, investment banking, management consultancy' :
    topPriority === 'remote' ? 'Remote-first tech companies, enterprise SaaS, US-headquartered firms with UK teams' :
    topPriority === 'progression' ? 'Series A to C scale-ups, structured consultancies' :
    topPriority === 'impact' ? 'Mission-driven scale-ups, digital transformation practices' :
    'FTSE 100 companies, established consultancies'
  );
  let con, conCtx;
  if (passiveBullets === 'yes' && noOutcomes === 'yes') {
    con = 'CV / Resume language and missing outcomes';
    conCtx = 'Your CV / Resume is showing passive language with no quantified outcomes. This is the most common reason for low interview conversion at your level. A hiring manager cannot assess your impact from task descriptions alone. This must be corrected before any application is submitted.';
  } else if (hasGap && isMid) {
    con = 'Undertitling suppressing your market value';
    conCtx = 'Based on your inputs, your current title is below the level you are operating at. This is directly depressing your salary and filtering you out of senior-level application pools before your experience is assessed.';
  } else if (redFlags === 'yes') {
    con = 'Role targeting quality';
    conCtx = 'Your JD analysis flagged red flags in the roles you are considering. Poorly-targeted applications waste effort and risk landing you in a position that replicates your current problems.';
  } else if (h <= 3 && isUrgent) {
    con = 'Capacity versus timeline mismatch';
    conCtx = 'Your timeline is urgent but your available hours per week are limited. This plan will under-deliver against its own timeline. Either extend to a moderate timeline or protect specific weekly slots before you start.';
  } else if (cvIssue) {
    con = 'CV / Resume positioning quality';
    conCtx = 'Your CV / Resume contains passive language or lacks quantified outcomes. Either issue limits interview conversion, particularly at a level where hiring managers are assessing impact and scale, not task lists.';
  } else {
    con = 'Market positioning and visibility';
    conCtx = 'Based on your inputs, your primary blocker is not skills or experience but how you are positioned in the market. Your profile needs to signal the level you are targeting before applications will convert at the rate you need.';
  }
  let adv;
  if (isSr) adv = 'Your Senior-level positioning means you are market-ready. The evidence of delivery and strategic influence you have built is exactly what hiring managers at your target level are looking for.';
  else if (hasGap && isMid) adv = 'You are likely delivering at a level above your current title. That gap is your primary negotiating leverage. Framed correctly in every application, it becomes the argument that justifies the salary step you are targeting.';
  else if (skills && /sql/i.test(skills)) adv = 'SQL proficiency combined with your cross-functional background positions you in the top tier for analytical and data-adjacent roles. This is a high-demand combination across every tech market.';
  else adv = 'Your cross-functional experience in ' + (ctitle || 'your current role') + ' positions you well for roles that require both technical depth and stakeholder-facing skills, a combination that is rarer than either in isolation.';

  const blk = [];
  if (passiveBullets === 'yes' || noOutcomes === 'yes') blk.push('1. CV / Resume language\n   Task-based or passive bullet points filter you out before a human reviews your application. Every bullet must open with an ownership verb and close with a measurable result. Apply your Tool 04 rewrites before any application goes out.');
  if (gaps && gaps.trim()) blk.push((blk.length + 1) + '. Skill gaps against target JDs\n   Your JD analysis identified skills in demand that are not yet prominent in your profile: ' + gaps + '. These need to appear in your CV / Resume, LinkedIn, and interview answers before final-round conversations begin.');
  if (!isSr) blk.push((blk.length + 1) + '. Title suppression\n   Your current title is filtering you out of senior-level application pools before your experience is reviewed. Updating your LinkedIn headline and CV / Resume summary to reflect your target level is the fastest lever available to you.');
  while (blk.length < 3) {
    if (blk.length === 1) blk.push('2. Network activation\n   The highest-converting channel at your level is second-degree LinkedIn connections and specialist recruiter relationships. Job boards alone will not produce enough quality conversations. Both channels must be active from Week 2.');
    else blk.push((blk.length + 1) + '. Market visibility\n   Hiring managers and recruiters cannot act on a profile they have not seen. A LinkedIn headline that reflects your target role rather than your current title significantly increases inbound interest without additional application effort.');
  }
  const stp = [];
  if (passiveBullets === 'yes') stp.push("Using passive CV / Resume language. Responsible for, worked on, and involved in are screening-out phrases. Apply your Tool 04 rewrites before sending a single application.");
  if (noOutcomes === 'yes') stp.push("Submitting bullets without results. If a statement cannot answer 'what did that change, save, or improve?', it is not ready to send.");
  if (redFlags === 'yes') stp.push("Applying to roles with unresolved red flags. No salary transparency, vague scope, and culture-risk language deserve scrutiny before you invest application effort.");
  stp.push("Applying at or below your current title level. Every application that mirrors your existing position resets your salary baseline and signals you are not targeting a step up.");
  stp.push("Waiting for the CV / Resume to feel perfect before applying. Appropriate quality, submitted consistently, outperforms perfection submitted rarely.");
  if (h <= 3) stp.push("Treating your job search as an occasional activity. At " + hours + " hours per week, each session needs a defined output. Browsing without submitting or contacting does not count.");
  const priNote =
    topPriority === 'salary' ? 'Your priority profile (salary-first) points toward financial services, fintech, and management consultancy as the highest-returning environments for your function. These sectors typically pay a 15-20% premium over equivalent roles elsewhere. Target them first.' :
    topPriority === 'remote' ? 'Your priority profile (flexibility-first) points toward enterprise SaaS, remote-first tech companies, and US-headquartered businesses with UK teams. These environments have the most embedded remote working cultures.' :
    topPriority === 'progression' ? 'Your priority profile (progression-first) points toward Series A to C tech companies and structured consultancies. Both promote on contribution rather than tenure, with the fastest title and salary step-change cycles available.' :
    topPriority === 'impact' ? 'Your priority profile (impact-first) points toward mission-driven scale-ups and digital transformation practices, where your work has direct line of sight to business outcomes.' :
    'Your priority profile (stability-first) points toward FTSE 100 companies and established consultancies with structured grade frameworks and predictable career paths.';
  const tlNote = isUrgent ? 'Urgent timeline. Any week without a measurable output extends your stay in your current role.' : isMod ? 'Moderate timeline. Enough runway to build quality without sacrificing targeting.' : 'Standard timeline. You have room to do this properly. Do not use the runway as a reason to delay.';
  const appAngle = angle || 'Lead with your most recent high-impact project. State the business problem, your specific contribution, and the measurable outcome in your first two lines.';
  const today = new Date();
  const sd = today.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
  const S = '='.repeat(52);
  const D = '-'.repeat(52);
  const out = [
    S, 'TECH CAREER MOVE STRATEGY REPORT', S,
    'Generated based on your Tool 01-05 inputs.',
    'Salary figures are estimates based on your inputs and market data.',
    'No employment outcome is guaranteed. Always verify live salary',
    'data before negotiating. Not professional careers advice.',
    S, '',
    D, '1. YOUR CURRENT POSITION (REALITY CHECK)', D, '',
    'Positioning level (based on your inputs): ' + level, '',
    hasGap
      ? 'Your current title appears to be below the level you are operating\nat. This undertitling is likely suppressing your salary' + (gapAmt ? ' by\napproximately ' + gapAmt : '') + ', and filtering you out of senior-level\napplication pools before your experience is assessed.'
      : 'Your positioning appears broadly aligned with your experience\nlevel. The opportunity is to sharpen how that experience is\ncommunicated, not to overstate it.',
    '', 'Primary constraint: ' + con, conCtx,
    '', 'Strongest advantage:', adv, '',
    D, '2. YOUR TARGET POSITION (PRIMARY MOVE)', D, '',
    'Target role: ' + primRole, '',
    'Salary target:', '   ' + salLine, '',
    'Company types to target:', '   ' + compLine, '',
    priNote, '',
    'Approach: Tier 1 companies first. Tier 3 is a fallback only.', '',
    D, '3. WHAT IS HOLDING YOU BACK (TOP 3 BLOCKERS)', D, '',
    blk.slice(0, 3).join('\n\n'), '',
    D, '4. WHAT TO STOP DOING IMMEDIATELY', D, '',
    stp.slice(0, 5).map((s, i) => (i + 1) + '. ' + s).join('\n\n'), '',
    D, '5. YOUR APPLICATION STRATEGY', D, '',
    'Where to apply:',
    '   -> ' + compLine,
    '   -> Direct company careers pages before job boards',
    '   -> Specialist recruiters in your function (2-3 contacts)',
    '   -> Second-degree LinkedIn connections at Tier 1 companies', '',
    'Where NOT to apply:',
    '   -> Roles at or below your current title',
    '   -> Companies with no salary transparency in their adverts',
    '   -> ' + (redFlags === 'yes' ? 'Roles that flagged red flags in your JD analysis' : 'Roles outside your sector without a clear transfer narrative'), '',
    'Weekly application target: ' + weeklyApps + ' tailored applications',
    '(Tailored means role-specific framing, not a new document each time.)', '',
    'Activity order:',
    '   1. Apply Tool 04 rewrites - before the first application goes out',
    '   2. Update LinkedIn headline, summary, and skills section',
    '   3. Recruiter outreach with a specific brief (2-3 specialists)',
    '   4. Second-degree network activation',
    '   5. Saved job alerts set for: ' + primRole, '',
    'Application angle:', '   ' + appAngle, '',
    D, '6. YOUR 90-DAY EXECUTION STRATEGY', D, '',
    tlNote, '',
    'MONTH 1 - FOUNDATION', '',
    '   Weeks 1-2: Apply Tool 04 rewrites across your full CV / Resume.',
    '              Update LinkedIn headline, summary, and skills.',
    '              Set job alerts for: ' + primRole + '.', '',
    '   Weeks 3-4: Submit first 3-5 applications to Tier 2 companies.',
    '              Contact 2-3 specialist recruiters with a specific brief.',
    '              Initiate 1-2 warm network conversations.', '',
    '   Milestone: CV / Resume updated. 6-8 applications submitted.',
    '              2 active recruiter relationships.', '',
    'MONTH 2 - ACTIVATION', '',
    '   Weeks 5-6: Increase to ' + weeklyApps + ' applications per week.',
    '              Prepare STAR-method answers for your 5 most likely',
    '              interview questions using your Tool 02 JD output.', '',
    '   Weeks 7-8: First interviews. Complete one recorded practice.',
    '              Begin salary negotiation prep using Tool 01 output.', '',
    '   Milestone: 10-15 applications submitted. Minimum 2 interviews.',
    '              Negotiation framework prepared.', '',
    'MONTH 3 - EXECUTION', '',
    '   Weeks 9-10: Manage active interview pipelines.',
    '               Maintain application volume even with live offers.', '',
    '   Weeks 11-12: Handle offers. Never accept on the day.',
    '                Request 48-72 hours. Compare against your',
    '                non-negotiables. Sign written offer before resigning.', '',
    '   Milestone: Signed written offer received.', '',
    D, '7. YOUR MOVE DECISION (LOCKED)', D, '',
    '   Target role:               ' + primRole,
    '   Salary target:             ' + (minSal || 'See Tool 01 output for your range'),
    '   Target companies:          ' + compLine,
    '   Weekly applications:       ' + weeklyApps + ' tailored applications',
    '   Non-negotiables:           ' + (dealBreaker || 'Complete Section 3 exercises if not already done'),
    '   Strategy start date:       ' + sd, '',
    S, 'CLOSING STATEMENT', S, '',
    'This strategy is designed to reposition you and support a structured',
    'career move within your stated timeframe. Consistent execution will',
    'significantly improve your chances of achieving that outcome.',
    '',
    'Salary figures and market data are based on your inputs and publicly',
    'available information at the time this tool was built. Always verify',
    'live market rates before entering salary negotiations. This report',
    'does not constitute professional careers, legal, or financial advice.',
    '',
    'Esther Speaks - estherspeaksofficial.com', S,
  ];
  return out.join('\n');
}
