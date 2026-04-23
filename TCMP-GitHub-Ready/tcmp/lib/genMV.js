const ROLES = {
  ba: {
    uk:  { jr:[32,38,44], mid:[46,55,64], sr:[62,72,85] },
    us:  { jr:[55,68,80], mid:[80,98,118], sr:[110,130,155] },
    uae: { jr:[120,145,165], mid:[165,220,265], sr:[240,310,370] },
    nr:  { jr:'Business Analyst', mid:'Senior Business Analyst', sr:'Lead Business Analyst' },
  },
  pm: {
    uk:  { jr:[40,48,58], mid:[58,70,83], sr:[75,90,110] },
    us:  { jr:[75,88,100], mid:[100,125,148], sr:[145,170,200] },
    uae: { jr:[150,185,215], mid:[200,270,325], sr:[300,390,480] },
    nr:  { jr:'Product Manager', mid:'Senior Product Manager', sr:'Director of Product' },
  },
  data: {
    uk:  { jr:[28,34,42], mid:[40,50,60], sr:[55,65,78] },
    us:  { jr:[55,68,80], mid:[80,100,120], sr:[108,130,155] },
    uae: { jr:[110,135,155], mid:[155,200,245], sr:[220,285,340] },
    nr:  { jr:'Data Analyst', mid:'Senior Data Analyst', sr:'Lead Data Analyst' },
  },
  proj: {
    uk:  { jr:[35,42,50], mid:[48,58,68], sr:[58,70,85] },
    us:  { jr:[60,72,85], mid:[85,105,125], sr:[110,135,160] },
    uae: { jr:[130,160,185], mid:[175,235,285], sr:[260,330,400] },
    nr:  { jr:'Project Manager', mid:'Senior Project Manager', sr:'Senior Programme Manager' },
  },
  eng: {
    uk:  { jr:[38,46,55], mid:[54,65,78], sr:[68,82,100] },
    us:  { jr:[80,100,120], mid:[110,138,165], sr:[155,185,225] },
    uae: { jr:[140,175,205], mid:[190,255,305], sr:[280,365,450] },
    nr:  { jr:'Software Engineer', mid:'Senior Software Engineer', sr:'Lead / Principal Engineer' },
  },
  gen: {
    uk:  { jr:[30,38,46], mid:[44,54,64], sr:[56,67,80] },
    us:  { jr:[55,68,80], mid:[80,100,118], sr:[105,128,152] },
    uae: { jr:[115,140,162], mid:[160,210,255], sr:[230,295,355] },
    nr:  { jr:'Analyst', mid:'Senior Analyst', sr:'Senior Specialist' },
  },
};

export default function genMV(role, years, ind, tools, loc, region) {
  const y = isNaN(parseInt(years)) ? 3 : Math.max(0, parseInt(years));
  const tl = role.toLowerCase();
  const isSr = /senior|lead|principal|head|director/i.test(tl);
  const isJr = /junior|graduate|entry|associate/i.test(tl);
  const t = tools || '';
  const noSQL = !/sql/i.test(t);
  const noCloud = !/azure|aws|gcp/i.test(t);
  const isUK = !region || region === 'United Kingdom';
  const isUS = region === 'United States';
  const isUAE = region === 'UAE / Middle East';

  let rk = 'gen';
  if (/business anal|b\.?a\b/i.test(tl)) rk = 'ba';
  else if (/product manager|product owner/i.test(tl)) rk = 'pm';
  else if (/data anal/i.test(tl)) rk = 'data';
  else if (/project manager|programme/i.test(tl)) rk = 'proj';
  else if (/developer|engineer|software/i.test(tl)) rk = 'eng';

  const band = (isSr || y >= 7) ? 'sr' : (isJr || y <= 2) ? 'jr' : 'mid';
  const lv = band === 'sr' ? 'Senior' : band === 'jr' ? 'Junior' : 'Mid-level';
  const rd = ROLES[rk];
  let nr = rd.nr[band];
  if (rk === 'gen' && band === 'mid') nr = 'Senior ' + role;
  if (rk === 'gen' && band === 'sr') nr = 'Head of ' + role;

  const lvDesc = isSr
    ? 'At this level, hiring managers expect delivery ownership and direct strategic influence. Ensure your CV / Resume reflects both.'
    : (isJr || y <= 2)
    ? 'At this stage, focus on demonstrating breadth over depth. Show you can work independently and take ownership of at least one clear deliverable.'
    : 'You have sufficient experience to make a credible case for a Senior title. Your current title may be suppressing interest from senior-level hiring managers.';

  const sec3 = (isUK || isUS || isUAE) ? '4' : '3';
  const sec4 = (isUK || isUS || isUAE) ? '5' : '4';

  const factors =
    '\n----------------------------------------------\n' + sec3 +
    '. FACTORS THAT WILL INCREASE YOUR MARKET VALUE\n   Three things that would make the biggest difference right now:\n\n   -> ' +
    (noSQL
      ? 'SQL proficiency: the single highest-ROI technical skill for analysts and PMs across every market. Increases hiring interest by 30-40% in financial services and tech.'
      : 'Advanced data storytelling: translating SQL or BI outputs into clear business decisions sets you apart from technical-only candidates.') +
    '\n\n   -> ' +
    (noCloud
      ? 'Cloud platform certification (Azure Fundamentals or AWS Cloud Practitioner): low cost, recognised globally, and adds significant value to your market rate.'
      : 'Formal Agile certification (PSM I or SAFe): high signal for hiring managers in product and delivery teams worldwide.') +
    '\n\n   -> ' +
    (y >= 5
      ? 'Senior stakeholder exposure with board or C-suite visibility: the most common gap between mid and senior positioning. At least one resume bullet must demonstrate this.'
      : 'Moving from contributor to accountable lead: owning a delivery end-to-end and quantifying the outcome converts a mid-level profile into a senior-level one.') +
    '\n\n----------------------------------------------\n' + sec4 +
    '. RECOMMENDED NEXT ROLE TITLE\n   ' + nr +
    '\n\n   Use this exact title in your LinkedIn headline, CV / Resume summary, and recruiter conversations. Applying for senior roles under a mid-level title reduces interview conversion significantly.';

  // ── UK ──────────────────────────────────────────────────────────
  if (isUK) {
    const [bmn, bmm, bmx] = rd.uk[band];
    const im =
      ind.includes('Financial') || ind.includes('Fintech') ? 1.18 :
      ind.includes('SaaS') || ind.includes('Tech') ? 1.12 :
      ind.includes('Consultancy') ? 1.10 :
      ind.includes('Insurance') ? 1.08 :
      ind.includes('Public') || ind.includes('Government') ? 0.82 :
      ind.includes('Healthcare') || ind.includes('NHS') ? 0.80 :
      ind.includes('Retail') ? 0.90 : 1.0;
    const lm =
      loc.includes('London') ? 1.22 :
      loc.includes('Bristol') ? 1.02 :
      loc.includes('Edinburgh') ? 0.93 :
      loc.includes('Manchester') ? 0.92 :
      (loc.includes('Birmingham') || loc.includes('Leeds')) ? 0.90 :
      loc.includes('Remote') ? 1.0 : 0.87;
    const fmt = n => '£' + (Math.round(n * im * lm) * 1000).toLocaleString();
    const gap = Math.round((bmm - bmn) * im * lm) * 1000;
    const under = y >= 4 && !isSr;
    return (
      '1. CURRENT MARKET RANGE\n   Entry of range:  ' + fmt(bmn) +
      '\n   Market midpoint: ' + fmt(bmm) +
      '\n   Top of range:    ' + fmt(bmx) +
      '\n\n   Figures reflect ' + loc + ' rates for ' + y + ' years in ' + (ind || 'your sector') + '.' +
      '\n\n----------------------------------------------\n2. POSITIONING LEVEL\n   ' + lv +
      '\n\n   ' + lvDesc +
      '\n\n----------------------------------------------\n3. SALARY GAP ESTIMATE\n   ' +
      (under
        ? 'If your current base is below ' + fmt(bmm) + ', you are likely underpaid by £' + gap.toLocaleString() + ' to £' + (gap + 8000).toLocaleString() + ' per year. This is a positioning problem, not a skills problem.'
        : 'At ' + y + ' years of experience your salary should sit near the midpoint (' + fmt(bmm) + '). If it is below this, the gap is almost certainly a title and positioning issue.') +
      '\n' + factors
    );
  }

  // ── USA ──────────────────────────────────────────────────────────
  if (isUS) {
    const [bmn, bmm, bmx] = rd.us[band];
    const cityMult =
      loc === 'NYC / New York' ? 1.28 :
      loc === 'SF / Bay Area' ? 1.38 :
      loc === 'Seattle' ? 1.22 :
      loc === 'Boston' ? 1.18 :
      loc === 'Washington DC' ? 1.15 :
      loc === 'Chicago' ? 1.06 :
      loc === 'LA / Los Angeles' ? 1.16 :
      loc === 'Austin' ? 1.01 :
      loc === 'Denver' ? 0.98 :
      loc === 'Atlanta' ? 0.93 :
      loc === 'Miami' ? 0.97 :
      loc === 'Remote (US)' ? 1.02 : 1.0;
    const im =
      ind.includes('Financial') || ind.includes('Fintech') ? 1.20 :
      ind.includes('SaaS') || ind.includes('Tech') ? 1.18 :
      ind.includes('Consultancy') ? 1.15 :
      ind.includes('Insurance') ? 1.08 :
      ind.includes('Public') || ind.includes('Government') ? 0.80 :
      ind.includes('Healthcare') ? 0.90 :
      ind.includes('Retail') ? 0.85 : 1.0;
    const fmt = n => '$' + (Math.round(n * im * cityMult) * 1000).toLocaleString();
    const gap = Math.round((bmm - bmn) * im * cityMult) * 1000;
    const under = y >= 4 && !isSr;
    const tierNote =
      (loc === 'SF / Bay Area' || loc === 'NYC / New York')
        ? '   Note: ' + loc + ' is a Tier 1 market. Cost of living is significantly\n   higher than most US cities. Total compensation (equity, bonus)\n   often adds 20-45% above base in this market.\n'
        : loc === 'Remote (US)'
        ? '   Remote roles vary widely by employer. Some apply location-based\n   pay adjustments. Always confirm the employer\'s pay policy.\n'
        : '';
    return (
      '1. CURRENT MARKET RANGE (' + loc + ')\n   Entry of range:  ' + fmt(bmn) +
      '\n   Market midpoint: ' + fmt(bmm) +
      '\n   Top of range:    ' + fmt(bmx) +
      '\n\n   Figures reflect ' + loc + ' base salary rates for ' + y + ' years\n   in ' + (ind || 'your sector') + '. US packages often include equity and\n   bonus that can add 15-40% to total compensation.\n' +
      (tierNote ? '\n' + tierNote : '') +
      '\n----------------------------------------------\n2. POSITIONING LEVEL\n   ' + lv +
      '\n\n   ' + lvDesc +
      '\n\n----------------------------------------------\n3. SALARY GAP ESTIMATE\n   ' +
      (under
        ? 'If your current base is below ' + fmt(bmm) + ', you are likely underpaid by $' + gap.toLocaleString() + ' to $' + (gap + 10000).toLocaleString() + ' per year based on your inputs. This is typically a positioning issue, not a skills gap.'
        : 'At ' + y + ' years of experience your salary should typically sit near the midpoint (' + fmt(bmm) + '). If it is below this, review your title positioning and negotiation approach.') +
      '\n' + factors
    );
  }

  // ── UAE ──────────────────────────────────────────────────────────
  if (isUAE) {
    const [bmn, bmm, bmx] = rd.uae[band];
    const im =
      ind.includes('Financial') || ind.includes('Fintech') ? 1.22 :
      ind.includes('SaaS') || ind.includes('Tech') ? 1.10 :
      ind.includes('Consultancy') ? 1.16 :
      ind.includes('Telecoms') ? 1.05 :
      ind.includes('Government') || ind.includes('Public') ? 0.85 : 1.0;
    const aed = 3.67;
    const fmtAED = n => 'AED ' + (Math.round(n * im) * 1000).toLocaleString() + ' p.a.';
    const fmtUSD = n => '~$' + (Math.round(n * im / aed) * 1000).toLocaleString();
    const gap = Math.round((bmm - bmn) * im) * 1000;
    const gapUSD = Math.round((bmm - bmn) * im / aed) * 1000;
    const under = y >= 4 && !isSr;
    return (
      '1. CURRENT MARKET RANGE (Dubai / UAE)\n   Entry of range:  ' + fmtAED(bmn) + '  (' + fmtUSD(bmn) + ')' +
      '\n   Market midpoint: ' + fmtAED(bmm) + '  (' + fmtUSD(bmm) + ')' +
      '\n   Top of range:    ' + fmtAED(bmx) + '  (' + fmtUSD(bmx) + ')' +
      '\n\n   Figures reflect Dubai market rates for ' + y + ' years in\n   ' + (ind || 'your sector') + '. UAE salaries are tax-free.\n   USD equivalent uses the AED fixed peg of 3.67.\n   Salaries in Abu Dhabi and other emirates may vary.' +
      '\n\n----------------------------------------------\n2. POSITIONING LEVEL\n   ' + lv +
      '\n\n   ' + lvDesc +
      '\n\n----------------------------------------------\n3. SALARY GAP ESTIMATE\n   ' +
      (under
        ? 'If your current package is below ' + fmtAED(bmm) + ' (' + fmtUSD(bmm) + '),\n   you are likely underpaid by approximately AED ' + gap.toLocaleString() + '  (~$' + gapUSD.toLocaleString() + ') per year.\n   In the UAE market this gap is almost always a negotiation and\n   positioning issue, not a skills gap.'
        : 'At ' + y + ' years of experience your package should typically sit near the\n   midpoint (' + fmtAED(bmm) + '). If it is below this, your title positioning\n   and market visibility are the most likely causes.') +
      '\n\n   UAE package note: housing allowance, medical cover, and end-of-service\n   gratuity are common components. Always compare total packages,\n   not base salary alone.\n' + factors
    );
  }

  // ── All other regions ────────────────────────────────────────────
  return (
    '1. POSITIONING LEVEL\n   ' + lv +
    '\n\n   ' + lvDesc +
    '\n\n----------------------------------------------\n2. GAP ANALYSIS\n   ' +
    (!isSr && y >= 4
      ? 'Your experience suggests you may be operating above your current title. That gap is almost certainly a positioning and visibility issue, not a skills gap.'
      : 'Your next step is to build a clear body of evidence that justifies the next title level. One quantified, high-impact project is more persuasive than years of experience alone.') +
    '\n\n   Salary data is not provided for ' + region + ' as pay structures vary\n   significantly by city, employer, and employment type in your market.\n\n   To research your local salary benchmark, use:\n   -> LinkedIn Salary:  linkedin.com/salary\n   -> Glassdoor:        glassdoor.com\n   -> Levels.fyi:       levels.fyi  (strongest for tech and product roles)\n   -> Payscale:         payscale.com\n\n   When researching, filter specifically by ' + lv + ' ' + nr + ' in your\n   city and sector. That is your benchmark number.\n' +
    factors
  );
}
