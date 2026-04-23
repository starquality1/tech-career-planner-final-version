'use client';
import NavButtons from '../NavButtons';

const CLAUSES = [
  ['1. Personal Use Only', 'This product is licensed for personal, non-commercial use by the individual purchaser only. It may not be resold, redistributed, shared, or reproduced in any form without written permission from Esther Speaks.'],
  ['2. No Copying or Distribution', 'The content, structure, exercises, frameworks, and tool logic within this product are the intellectual property of Esther Speaks. You may not copy, screenshot, or reproduce any section for distribution, teaching, or commercial purposes.'],
  ['3. Tool Outputs', 'The embedded tools generate outputs based on the information you provide using structured logic and market data. Outputs are intended as a starting point for your own research and planning, not as professional career or legal advice. Results vary based on your inputs.'],
  ['4. No Employment Guarantee', 'Esther Speaks makes no guarantee of employment outcomes. This product provides strategic frameworks and tools to support your search. Results depend entirely on the effort, accuracy, and execution of the individual user.'],
  ['5. Data and Privacy', 'No data entered into this product is stored or transmitted by Esther Speaks. Do not enter sensitive personal information such as your National Insurance number, full home address, or banking details into any field within this product.'],
  ['6. Accuracy of Information', 'Salary ranges, market trends, and role information may change. While all content has been carefully developed, Esther Speaks is not liable for decisions made based solely on the outputs of this product. Always verify salary data with live market sources before negotiating.'],
  ['7. Copyright Notice', 'All content in this product is protected under copyright law. Unauthorised reproduction of any section of this product, in any format, is prohibited.'],
];

export default function Terms({ go }) {
  return (
    <div className="page">
      <NavButtons go={go} back="s6" backLabel="Section 06" />
      <div className="seceyebrow">Legal</div>
      <h1 className="sectitle">Terms & Usage</h1>
      <p className="secintro">Please read these terms before using this product. By accessing the Tech Career Move Planner, you agree to the following conditions.</p>

      {CLAUSES.map(([title, text]) => (
        <div key={title} className="termsec">
          <h3>{title}</h3>
          <p>{text}</p>
        </div>
      ))}

      <div className="termsec" style={{ marginTop: 8 }}>
        <h3>8. Important Disclaimer</h3>
        <p>The content, tools, frameworks, and outputs within this product are provided for informational and educational purposes only. Nothing in this product constitutes professional careers advice, legal advice, financial advice, or any other form of regulated professional guidance. Esther Speaks is not a registered careers adviser, solicitor, or financial adviser. Any action you take based on the content of this product is taken at your own discretion and risk. Salary data, role titles, market conditions, and employer information referenced throughout this product are based on publicly available market information at the time of development and may not reflect current conditions. You should independently verify all information before making career or financial decisions. Esther Speaks accepts no liability for any loss, damage, or adverse outcome arising directly or indirectly from use of this product.</p>
      </div>

      <div style={{ background: '#EDE8DC', padding: '16px 20px', marginTop: 28, borderLeft: '3px solid #C9A84C' }}>
        <p style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 13.5, color: '#1B2A4A', lineHeight: 1.7 }}>
          For usage rights enquiries or to discuss a commercial licence, visit{' '}
          <a href="https://estherspeaksofficial.com" target="_blank" rel="noopener noreferrer" style={{ color: '#1B2A4A', fontWeight: 700 }}>estherspeaksofficial.com</a>
        </p>
      </div>

      <div className="pagefooter">© Esther Speaks. All rights reserved. For personal use only.</div>
    </div>
  );
}
