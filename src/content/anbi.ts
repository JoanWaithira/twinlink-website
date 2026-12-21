/**
 * ANBI & Transparency: the information the Dutch Tax Administration (Belastingdienst) asks an ANBI to
 * publish. Facts come from the foundation's statutes (deed of incorporation, 2 March 2026) in
 * public/legal/statutes-twinlink.eu.pdf.
 *
 * To publish a document: put the PDF in public/legal/ and set its `href` below (e.g. '/legal/policy-plan-2026-2028.pdf').
 * Documents without an href show as "to be published" with their due date.
 */
import { site } from './site';

export const anbi = {
  seo: {
    title: 'ANBI & Transparency | twinlink.eu',
    description: 'Foundation details, objectives, board, remuneration policy, policy plan, annual reports and financial statements of Stichting twinlink.eu.',
  },
  eyebrow: 'ANBI & Transparency',
  headline: 'Open about who we are and how we work.',
  intro:
    'Stichting twinlink.eu is a non-profit foundation. As a public benefit organisation (Algemeen Nut Beogende Instelling, ANBI) we publish the information below, as the Dutch Tax Administration asks.',

  // TO CONFIRM: ANBI status granted by the Belastingdienst (the March 2026 policy documents said "application pending").
  status: 'Registered as an ANBI by the Dutch Tax Administration (Belastingdienst).',
  register: 'https://anbi.belastingdienst.nl/',

  details: [
    { label: 'Name', value: 'Stichting twinlink.eu' },
    { label: 'RSIN / tax number', value: site.org.rsin },
    { label: 'Chamber of Commerce (KvK)', value: site.org.kvk },
    { label: 'Registered seat', value: 'Municipality of Enschede' },
    { label: 'Postal address', value: `${site.org.street}, ${site.org.postcode}, ${site.org.country}` },
    { label: 'Email', value: 'info@twinlink.eu', href: 'mailto:info@twinlink.eu' },
    { label: 'Founded', value: '2 March 2026' },
  ],

  // Article 2 of the statutes, in English; the Dutch original is in the statutes.
  objective: [
    'The foundation promotes the public good by developing, managing and sharing open and interoperable Local Digital Twin (LDT) solutions, together with the knowledge, methods and standards behind them, aiming for sustainable, inclusive and safe living environments.',
    'It pursues this aim, among other things, by supporting collaboration between public bodies, knowledge institutions, civil society organisations and other stakeholders, and by making open-source tools, reference implementations and best practices available.',
  ],
  objectiveNl:
    'De stichting heeft ten doel het bevorderen van het algemeen nut door het ontwikkelen, beheren en uitdragen van open en interoperabele Local Digital Twin (LDT)-oplossingen en bijbehorende kennis, methoden en standaarden, met het oog op duurzame, inclusieve en veilige leefomgevingen.',

  board: [
    { role: 'Chair (voorzitter)', name: 'Dr. Yashar Hajimolana' },
    { role: 'Secretary (secretaris)', name: 'Bram Reinders MSc' },
    { role: 'Treasurer (penningmeester)', name: 'Dr. Mila Koeva' },
  ],

  remuneration: [
    'Board members receive no remuneration for their work (statutes, article 3.8). They are only entitled to reimbursement of expenses they make for the foundation and, where applicable, a modest attendance fee (vacatiegeld) that is not excessive.',
    // TO CONFIRM: remuneration policy for staff and interns, as set by the board.
    'Staff and interns: the board’s remuneration policy for staff will be published here.',
  ],

  // Main points of the policy plan, as laid down in the statutes (articles 2 and 8).
  policy: [
    { title: 'What we do', body: 'We develop and share open, interoperable local digital twins and the parts they are built from, so municipalities, regions and their partners can reuse them instead of starting from scratch.' },
    { title: 'How we work', body: 'Through collaboration between public bodies, knowledge institutions, civil society and other stakeholders, and by publishing open-source tools, reference implementations and best practices.' },
    { title: 'How we raise funds', body: 'Our assets come from subsidies, donations, legacies, inheritances and other income.' },
    { title: 'How we manage and spend our assets', body: 'We have no profit motive and hold no more assets than reasonably needed to achieve our objective. All funds are spent on that objective.' },
  ],

  // Documents. Set href once a PDF is in public/legal/.
  documents: [
    { id: 'statutes', title: 'Statutes (deed of incorporation)', note: 'Stichting twinlink.eu, 2 March 2026', href: '/legal/statutes-twinlink.eu.pdf' },
    { id: 'policy-plan', title: 'Policy plan', note: 'Full plan to be published', href: '' },
    { id: 'activity-report-2026', title: 'Annual activity report 2026', note: 'Published by 30 June 2027', href: '' },
    { id: 'financial-statements-2026', title: 'Financial statements 2026', note: 'Balance sheet and statement of income and expenditure, published by 30 June 2027', href: '' },
  ],

  // Highlights of 2026, until the full activity report is published.
  activities: [
    'Launched the Aadorp Energy Twin: the whole village in 3D, with a planner for insulation, heat pumps and solar.',
    'Ran pilots with the village of Aadorp and the municipality of Almelo.',
    'Worked with the University of Twente on open digital twin foundations for research and practice.',
    'Contributed to the European Local Digital Twin Toolbox and aligned our projects with MIM8.',
    'Presented our work at GeoSofia 2026, Smart City Expo World Congress Barcelona and the Apply AI Summit in Brussels.',
  ],

  financialYear: 'The financial year is the calendar year. Within six months after the end of each year the board draws up the balance sheet and the statement of income and expenditure (statutes, article 7). The first financial year runs from 2 March to 31 December 2026.',
};
