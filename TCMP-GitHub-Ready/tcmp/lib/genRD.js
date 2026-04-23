const PROFILES = {
  salary: {
    r: [
      ['Senior Business Analyst in Financial Services or Fintech', 'Fintech and investment banking pay a 15-20% premium over other sectors for equivalent roles, with faster promotion cycles.'],
      ['Product Analyst at a Growth-Stage Tech Company', 'Series B to D companies pay competitively and often offer equity that significantly increases total compensation.'],
      ['Management Consultant in a Tech Practice', 'Consultancies pay substantially above-market for the same technical skills, particularly at the senior tier.'],
    ],
    c: [
      'Fintech and investment banks (Revolut, Monzo, Wise, Barclays Digital) - the highest analyst salaries in the UK',
      'Management consultancies with tech practices (Accenture, Deloitte, KPMG Technology) - strong structured salary progression',
      'Series B to D tech companies - competitive base plus equity with faster review cycles than corporates',
    ],
    a: [
      ['Public Sector roles', 'Salary bands are capped and progression is slow. The market premium for your skills is not available here.'],
      ['Large enterprise IT in retail or media', 'These environments typically pay 15-20% below financial services for equivalent roles.'],
    ],
    ang: 'Position yourself as commercially-minded. Lead every application with a quantified financial, efficiency, or revenue outcome. Numbers close offers.',
    sal: (p) => p.salary >= 4 ? '£68,000-£88,000 (London fintech or consultancy) or £58,000-£72,000 (growth tech, remote)' : '£55,000-£72,000',
    extra: (p) => p.salary >= 4 ? 'To reach the top of this range: one quantified outcome on your CV, a title that signals the seniority you are targeting, and at least one high-value technical skill such as SQL, Power BI, Python, or a cloud certification.' : '',
  },
  remote: {
    r: [
      ['Senior Business Analyst at an Enterprise SaaS Company', 'Enterprise SaaS companies normalised remote working and typically offer structured remote or hybrid policies with strong async culture.'],
      ['Product Manager at a Remote-First Organisation', 'Distributed product teams are standard at scale-ups and mid-size tech firms. Salary remains competitive while flexibility is embedded.'],
      ['Agile Delivery Manager', 'Delivery managers in tech companies frequently operate across multiple locations. Remote structures are common at this level.'],
    ],
    c: [
      'Remote-first tech companies - full remote embedded in the culture, not bolted on',
      'US-headquartered tech companies with UK teams - tend to have more mature and better-resourced remote working frameworks',
      'Mid-size UK SaaS businesses (50-250 employees) - more flexible than large corporates without early-stage instability',
    ],
    a: [
      ['Financial Services in city offices', 'Banks are actively increasing in-office requirements. Your flexibility expectations will conflict with their current direction.'],
      ['Government or public sector contracts requiring security clearance', 'These increasingly require on-site presence and restrict remote working significantly.'],
    ],
    ang: 'Emphasise your ability to work autonomously, deliver without micromanagement, and communicate clearly in asynchronous environments. Remote roles attract high volumes - async communication skills are the differentiator.',
    sal: () => '£55,000-£78,000 depending on role level and company size',
    extra: () => '',
  },
  progression: {
    r: [
      ['Senior Business Analyst at a Scale-Up Tech Company', 'Fast-growing companies promote on contribution, not tenure. Two years of strong performance typically produces a title and salary step change.'],
      ['Product Manager (transitioning from BA or analyst background)', 'The BA-to-PM move is one of the highest-value career pivots in the UK market, with a salary uplift of 20-35% at equivalent experience levels.'],
      ['Delivery Manager or Programme Manager', 'A strong route for experienced analysts who want people leadership and broader impact without moving into pure management.'],
    ],
    c: [
      'Series A to C tech companies (50-200 employees) - fastest promotion cycles and highest learning density',
      'Consultancies with structured grade frameworks - clear promotion criteria, regular cycles, and transparent paths',
      'Product-led companies rather than IT departments - analytical skills convert directly into product ownership',
    ],
    a: [
      ['Large enterprise IT departments', 'Promotion cycles of 2-5 years are common. Titles and bands require multiple levels of approval to change.'],
      ['Roles with no stated career framework', 'If the advert does not describe progression and the company cannot articulate it at interview, it does not exist.'],
    ],
    ang: 'Frame every application around where you are going, not just where you have been. Ask about the progression path in every first conversation, not at offer stage.',
    sal: () => '£55,000-£82,000 depending on company stage, sector, and your negotiation',
    extra: () => '',
  },
  impact: {
    r: [
      ['Product Manager at a Mission-Driven Tech Company', 'Health tech, climate tech, and edtech offer high-impact work with market-rate salaries and stronger purpose alignment.'],
      ['Lead Business Analyst in a Digital Transformation Programme', 'Transformation programmes carry board-level visibility and the work has direct, measurable business impact.'],
      ['Strategy and Operations Analyst', 'Sits at the intersection of business strategy and delivery with direct line of sight to outcomes and strong senior exposure.'],
    ],
    c: [
      'Mission-driven scale-ups in health tech, edtech, or climate tech - high-impact work and often strong culture alignment',
      'Big tech companies internal strategy or operations teams - large-scale impact with significant resources',
      'Digital transformation practices at consultancies - high variety, complex problems, and frequent senior stakeholder exposure',
    ],
    a: [
      ['Process maintenance roles in large IT departments', 'Impact is diffuse and often invisible at this level. The work is unlikely to stretch you.'],
      ['Highly regulated environments with restricted scope for change', 'Compliance-heavy roles can constrain the kind of impact you are looking for.'],
    ],
    ang: 'Talk about the business problem you solved, not the process you followed. Impact-driven professionals need to demonstrate systems-level thinking, not task-level execution.',
    sal: () => '£60,000-£85,000 depending on sector, company size, and location',
    extra: () => '',
  },
  stability: {
    r: [
      ['Business Analyst at an Established Enterprise Organisation', 'FTSE 100 companies offer structured roles, clear processes, and long-term stability that startups cannot match.'],
      ['Senior Project Manager via Government Framework Contracts', 'Public sector framework agreements offer stable tenure, structured career paths, and increasingly competitive salaries.'],
      ['Change Manager at a Large Organisation', 'These roles offer predictable workloads, structured career paths, and genuine tenure in established organisations.'],
    ],
    c: [
      'FTSE 100 companies in financial services, utilities, or telecoms - structured roles with clear grade frameworks',
      'Government framework contracts via IR35-compliant engagement - stability with above-market day rates',
      'Established consultancies with long-term client engagements - varied but stable work',
    ],
    a: [
      ['Early-stage startups (Seed to Series A)', 'High failure rates, unstable environments, and frequently shifting priorities conflict directly with a stability priority.'],
      ['Short-term project-based contracts', 'Contract work requires continuous business development and gap management. Not aligned with stability as a primary goal.'],
    ],
    ang: 'Emphasise your track record of delivering reliably in complex, multi-stakeholder environments. Stability-focused organisations value consistency and clear communication above everything else.',
    sal: () => '£52,000-£70,000 depending on sector and location',
    extra: (p) => p.stability >= 4 && p.salary <= 3 ? 'Note: stability and high salary are sometimes in tension. Public sector and large enterprise offer stability but salary progression is typically slower than fintech or tech companies.' : '',
  },
};

export default function genRD(p) {
  const sorted = Object.entries(p).sort((a, b) => b[1] - a[1]);
  const top = sorted[0][0];
  const pr = PROFILES[top] || PROFILES.progression;

  return (
    '1. TOP 3 RECOMMENDED ROLE TITLES\n\n   -> ' + pr.r[0][0] + '\n      ' + pr.r[0][1] +
    '\n\n   -> ' + pr.r[1][0] + '\n      ' + pr.r[1][1] +
    '\n\n   -> ' + pr.r[2][0] + '\n      ' + pr.r[2][1] +
    '\n\n----------------------------------------------\n2. COMPANY TYPES TO TARGET\n\n   -> ' + pr.c[0] +
    '\n   -> ' + pr.c[1] +
    '\n   -> ' + pr.c[2] +
    '\n\n----------------------------------------------\n3. ROLES TO AVOID\n\n   x ' + pr.a[0][0] + ': ' + pr.a[0][1] +
    '\n   x ' + pr.a[1][0] + ': ' + pr.a[1][1] +
    '\n\n----------------------------------------------\n4. POSITIONING ANGLE\n   ' + pr.ang +
    '\n\n----------------------------------------------\n5. SALARY REALISM CHECK\n   Based on your priority profile, your realistic UK target salary is:\n   ' + pr.sal(p) +
    (pr.extra(p) ? '\n\n   ' + pr.extra(p) : '')
  );
}
