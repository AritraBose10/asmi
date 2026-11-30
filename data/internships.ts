/**
 * Summer Internship Programme (SIP) 2026 — generated from the two SIP status sheets
 * ("BBA 4th SIP Status (2026)" and "MBA 2nd Status of SIP 2025-27").
 * Only accepted internships with a named organisation are listed; contact details are
 * deliberately left out. Logos live in /public/logos/companies — a company with no `logo`
 * renders as a monogram tile. Edit by hand freely; nothing regenerates this file.
 */
import { MEDIA, applyPhotos, slugify } from './media';

/** `photo` comes from data/media/students.json (key `intern-<name-slug>`), editable in the CMS. */
export type Internship = { name: string; role: string; company: string; program: 'MBA' | 'BBA'; domain: string; photo?: string };

export const INTERNSHIPS: Internship[] = [
  { name: "Md Kazim", role: "Operations Manager", company: "Brill Rooms", program: "BBA", domain: "Operations" },
  { name: "Ridhima Jaiswal", role: "Marketing Intern", company: "Bengal Chemicals & Pharmaceuticals", program: "BBA", domain: "Marketing" },
  { name: "Shan Biswas", role: "Blogging & Journalism Intern", company: "Unessa Foundation", program: "BBA", domain: "Research" },
  { name: "Diti Mondal", role: "Data Analytics Intern", company: "3 Skills", program: "BBA", domain: "Analytics" },
  { name: "Shabber Khan", role: "Data Analyst", company: "Analytics Career Connect", program: "BBA", domain: "Analytics" },
  { name: "Sudiksha", role: "Marketing & Operations Intern", company: "Archetive Visuals", program: "BBA", domain: "Marketing" },
  { name: "Suvam Chatterjee", role: "Marketing & Operations Intern", company: "Archetive Visuals", program: "BBA", domain: "Marketing" },
  { name: "Tushar Kumar Agarwal", role: "Marketing & Operations Intern", company: "Archetive Visuals", program: "BBA", domain: "Marketing" },
  { name: "Shresthata Mukherjee", role: "Marketing & Operations Intern", company: "Archetive Visuals", program: "BBA", domain: "Marketing" },
  { name: "Zoya Haque", role: "Growth Associate Intern", company: "Cerkle", program: "BBA", domain: "Sales" },
  { name: "Shaurya Sikdar Mathew", role: "Growth Associate Intern", company: "Cerkle", program: "BBA", domain: "Sales" },
  { name: "Arati Jaiswal", role: "HR Intern", company: "CrispCo", program: "BBA", domain: "HR" },
  { name: "Mayukhmallya Ghosh", role: "Outreach Coordinator (Marketing)", company: "Fest5 International Film Festival", program: "BBA", domain: "Marketing" },
  { name: "Samya Sengupta", role: "Outreach Coordinator (Marketing)", company: "Fest5 International Film Festival", program: "BBA", domain: "Marketing" },
  { name: "Kalishankar Mondal", role: "Outreach Coordinator (Marketing)", company: "Fest5 International Film Festival", program: "BBA", domain: "Marketing" },
  { name: "Dipmala Dey", role: "Marketing Intern", company: "ITC Integrated Business Services", program: "BBA", domain: "Marketing" },
  { name: "Sneha Ghosh", role: "Digital Marketing Intern", company: "JSN & Technologies", program: "BBA", domain: "Marketing" },
  { name: "Aditya Kumar", role: "Marketing Intern", company: "Paradox Innovator", program: "BBA", domain: "Marketing" },
  { name: "Anindya Sundar Jana", role: "Digital Marketing Intern", company: "Rupam Jewellers", program: "BBA", domain: "Marketing" },
  { name: "Ayushi Sarkar", role: "HR Intern", company: "Tata Steel", program: "BBA", domain: "HR" },
  { name: "Aman Mishra", role: "Business Analytics Intern", company: "Thump Service & Solutions", program: "BBA", domain: "Analytics" },
  { name: "Aayushi Singh", role: "Insurance Agent", company: "Axis Max Life Insurance", program: "BBA", domain: "Sales" },
  { name: "Aditya", role: "Sales Man", company: "Thunder Motors", program: "BBA", domain: "Sales" },
  { name: "Ishani Das", role: "Insurance Consultant", company: "Bajaj Life Insurance", program: "MBA", domain: "Sales" },
  { name: "Rahul Chowdhury", role: "Insurance Consultant", company: "Bajaj Life Insurance", program: "MBA", domain: "Sales" },
  { name: "Sneha Bera", role: "Marketing Intern", company: "ALSOL", program: "MBA", domain: "Marketing" },
  { name: "Subhradeep Sinha", role: "Finance Intern", company: "Agarwal Sangria & Co.", program: "MBA", domain: "Finance" },
  { name: "Udita Roy", role: "Digital Marketing & Research", company: "eDominer", program: "MBA", domain: "Marketing" },
  { name: "Zara Rakhshaan", role: "HR Intern", company: "ITC Hotels", program: "MBA", domain: "HR" },
  { name: "Pousalee Guha", role: "Marketing Intern", company: "Leaadrax", program: "MBA", domain: "Marketing" },
  { name: "Rukan Ahmad", role: "Outreach Coordinator (Marketing)", company: "Fest5 International Film Festival", program: "MBA", domain: "Marketing" },
  { name: "Aniruddha Chand", role: "MIS Intern", company: "Baazar Kolkata", program: "MBA", domain: "Analytics" },
  { name: "Sohom Banerjee", role: "Finance Intern", company: "Bengal Chemicals & Pharmaceuticals", program: "MBA", domain: "Finance" },
  { name: "Chetna Kumari Singh", role: "Finance Intern", company: "Bengal Chemicals & Pharmaceuticals", program: "MBA", domain: "Finance" },
  { name: "Mousumi Chowdhury", role: "HR Intern", company: "Bengal Chemicals & Pharmaceuticals", program: "MBA", domain: "HR" },
  { name: "Raunak Mukhopadhyay", role: "HR Intern", company: "East India Pharmaceutical Works", program: "MBA", domain: "HR" },
  { name: "Subhadeep Bala", role: "Marketing Intern", company: "eWards (Arjava Group)", program: "MBA", domain: "Marketing" },
  { name: "Rahul Bose", role: "Finance Intern", company: "Jindal Projects & Engineers", program: "MBA", domain: "Finance" },
  { name: "Rajdeep Dey", role: "Marketing Intern", company: "Jindal Projects & Engineers", program: "MBA", domain: "Marketing" },
  { name: "Rajdeep Nandan", role: "Insurance Consultant", company: "Bajaj Life Insurance", program: "MBA", domain: "Sales" },
  { name: "Jnui Pradhan", role: "HR Intern", company: "Indorama India", program: "MBA", domain: "HR" },
  { name: "Sweeta Karmakar", role: "HR Intern", company: "Jindal Projects & Engineers", program: "MBA", domain: "HR" },
  { name: "Rohit Pahari", role: "HR Intern", company: "Jindal Projects & Engineers", program: "MBA", domain: "HR" },
  { name: "Sneha Saha", role: "Finance Intern", company: "Jindal Projects & Engineers", program: "MBA", domain: "Finance" },
  { name: "Anirban Kundu", role: "Marketing Intern", company: "GAO Tek", program: "MBA", domain: "Marketing" },
  { name: "Ayush Kumar Gupta", role: "Marketing Intern", company: "Saroj Gupta Cancer Centre & Research Institute", program: "BBA", domain: "Marketing" },
  { name: "Soumajit Roy", role: "Marketing Intern", company: "King Sports Management", program: "MBA", domain: "Marketing" },
  { name: "Rudra Pratap Singh", role: "Marketing Intern", company: "GAO Tek", program: "MBA", domain: "Marketing" },
  { name: "Ayush Shaw", role: "Marketing Intern", company: "Gupta Enclave", program: "MBA", domain: "Marketing" },
  { name: "Sohela Mitra", role: "HR Intern", company: "Cubic Jobs", program: "MBA", domain: "HR" },
  { name: "Anusha Chhetri", role: "HR Intern", company: "Cubic Jobs", program: "MBA", domain: "HR" },
  { name: "Sajit Aktar", role: "Insurance Consultant", company: "Bajaj Life Insurance", program: "MBA", domain: "Sales" },
  { name: "Adila Muskan", role: "Insurance Consultant", company: "Bajaj Life Insurance", program: "MBA", domain: "Sales" },
  { name: "Debaranjan Das", role: "Insurance Consultant", company: "Bajaj Life Insurance", program: "MBA", domain: "Sales" },
  { name: "Chandni Biswas", role: "HR Intern", company: "E-Intellisense", program: "MBA", domain: "HR" },
  { name: "Pallabi Mondal", role: "Billing Intern", company: "Saroj Gupta Cancer Centre & Research Institute", program: "MBA", domain: "Finance" },
  { name: "Rimjhim Poddar", role: "HR Intern", company: "E-Intellisense", program: "MBA", domain: "HR" },
  { name: "Sayan Mondal", role: "Finance Intern", company: "Kulti Madad Foundation", program: "MBA", domain: "Finance" },
  { name: "Subhajit Dalui", role: "HR Intern", company: "Haldia Engineering Company", program: "MBA", domain: "HR" },
  { name: "Deepanwita Basak", role: "Finance Intern", company: "Learning Beyond Boundaries", program: "MBA", domain: "Finance" },
  { name: "Pritam Nath", role: "Marketing Intern", company: "Skayy Realltyy", program: "MBA", domain: "Marketing" },
  { name: "Sarjil Zaheed", role: "Finance Intern", company: "Learning Beyond Boundaries", program: "MBA", domain: "Finance" },
  { name: "Anisha Saha", role: "HR Intern", company: "GAO Tek", program: "MBA", domain: "HR" },
  { name: "Biswadeep Basak", role: "HR Intern", company: "Vedricx Global", program: "MBA", domain: "HR" },
  { name: "Mrinmoy Maity", role: "HR Intern", company: "Haldia Engineering Company", program: "MBA", domain: "HR" },
  { name: "Sarthak Kumar Mitra", role: "HR Intern", company: "East India Pharmaceutical Works", program: "MBA", domain: "HR" },
  { name: "Ariyan Mehamood", role: "Marketing Intern", company: "E-Intellisense", program: "MBA", domain: "Marketing" },
  { name: "Debnath Das", role: "Marketing Intern", company: "Gyaan Kars Technologies", program: "MBA", domain: "Marketing" },
  { name: "Neezar Hossain", role: "Marketing Intern", company: "E-Intellisense", program: "MBA", domain: "Marketing" },
  { name: "Raima Khatun", role: "Marketing Intern", company: "E-Intellisense", program: "MBA", domain: "Marketing" },
  { name: "Md Masud", role: "Marketing Intern", company: "E-Intellisense", program: "MBA", domain: "Marketing" },
  { name: "Aniket Kumar Shaw", role: "Finance Intern", company: "Learning Beyond Boundaries", program: "MBA", domain: "Finance" },
  { name: "Ankit Singh", role: "Marketing Intern", company: "E-Intellisense", program: "MBA", domain: "Marketing" },
  { name: "Asmita Paul", role: "Finance Intern", company: "Arindam & Associates, Chartered Accountants", program: "MBA", domain: "Finance" },
  { name: "Esha Karmakar", role: "HR Intern", company: "GAO Tek", program: "MBA", domain: "HR" },
  { name: "Jatin Kumar Ray", role: "Finance Intern", company: "Learning Beyond Boundaries", program: "MBA", domain: "Finance" },
  { name: "Md Shanawaz", role: "Marketing Intern", company: "Seema Enterprises", program: "MBA", domain: "Marketing" },
  { name: "Md Javed Ansari", role: "Finance Intern", company: "Learning Beyond Boundaries", program: "MBA", domain: "Finance" },
  { name: "Md Ramiz Hossain Shah", role: "HR Intern", company: "S'Decor", program: "MBA", domain: "HR" },
  { name: "Raima Chakraborty", role: "Finance Intern", company: "Karco Industries", program: "MBA", domain: "Finance" },
  { name: "Rajiv Kumar", role: "Insurance Consultant", company: "Bajaj Life Insurance", program: "MBA", domain: "Sales" },
  { name: "Rajiv Mahapatra", role: "Finance Intern", company: "Haldia Engineering Company", program: "MBA", domain: "Finance" },
  { name: "S. Rohit", role: "HR Intern", company: "Haldia Engineering Company", program: "MBA", domain: "HR" },
  { name: "Sanjana Bhanja", role: "Marketing Intern", company: "SDLS Logistics", program: "MBA", domain: "Marketing" },
  { name: "Shibabrata Saha", role: "Marketing Intern", company: "Deep Furniture", program: "MBA", domain: "Marketing" },
  { name: "Sinjini Ghoshal", role: "Marketing Intern", company: "Jindal Projects & Engineers", program: "MBA", domain: "Marketing" },
  { name: "Soumodeep Bhattacharya", role: "Marketing Intern", company: "Jindal Projects & Engineers", program: "MBA", domain: "Marketing" },
  { name: "Suraj Jana", role: "HR Intern", company: "Kulti Madad Foundation", program: "MBA", domain: "HR" },
  { name: "Yogita", role: "Finance Intern", company: "Eureka", program: "MBA", domain: "Finance" },
  { name: "Sankalita Paul", role: "HR Intern", company: "GAO Tek", program: "MBA", domain: "HR" },
  { name: "Liza Panday", role: "Finance Intern", company: "Learning Beyond Boundaries", program: "MBA", domain: "Finance" },
  { name: "Olivia Roy", role: "Finance Intern", company: "Learning Beyond Boundaries", program: "MBA", domain: "Finance" },
  { name: "Simon Paul", role: "Marketing Intern", company: "GAO Tek", program: "MBA", domain: "Marketing" },
];
applyPhotos(INTERNSHIPS, MEDIA.students, (i) => `intern-${slugify(i.name)}`);
// Interns with a headshot first, so the homepage reel and the list lead with faces (sort is stable).
INTERNSHIPS.sort((a, b) => Number(!!b.photo) - Number(!!a.photo));

/** Logo per organisation (only where an official logo could be sourced). */
export const COMPANY_LOGOS: Record<string, string> = {
  "Bengal Chemicals & Pharmaceuticals": '/logos/companies/bengal-chemicals-mark.png',
  "Unessa Foundation": '/logos/companies/unessa.png',
  "Analytics Career Connect": '/logos/companies/analytics-career-connect.png',
  "ITC Integrated Business Services": '/logos/companies/itc.png',
  "Paradox Innovator": '/logos/companies/paradox-innovator.png',
  "Tata Steel": '/logos/companies/tata-steel.svg',
  "Axis Max Life Insurance": '/logos/companies/axis-max-life-mark.svg',
  "Bajaj Life Insurance": '/logos/companies/bajaj-life-mark.png',
  "eDominer": '/logos/companies/edominer.png',
  "ITC Hotels": '/logos/companies/itc-hotels.svg',
  "eWards (Arjava Group)": '/logos/companies/ewards.png',
  "Indorama India": '/logos/companies/indorama.svg',
  "GAO Tek": '/logos/companies/gaotek.png',
  "Saroj Gupta Cancer Centre & Research Institute": '/logos/companies/sgccri-mark.png',
  "Cubic Jobs": '/logos/companies/cubic-jobs-mark.png',
  "E-Intellisense": '/logos/companies/e-intellisense-mark.png',
  "Baazar Kolkata": '/logos/companies/baazar-kolkata.png',
  "Fest5 International Film Festival": '/logos/companies/fest5.png',
  "Rupam Jewellers": '/logos/companies/rupam-jewellers.png',
  "Archetive Visuals": '/logos/companies/archetive-visuals.png',
  "Cerkle": '/logos/companies/cerkle.png',
  "CrispCo": '/logos/companies/crispco.svg',
  "ALSOL": '/logos/companies/alsol.png',
  "Thump Service & Solutions": '/logos/companies/thump-service-solutions.png',
  "East India Pharmaceutical Works": '/logos/companies/east-india-pharmaceutical.png',
  "Jindal Projects & Engineers": '/logos/companies/jindal-projects-engineers.png',
  "King Sports Management": '/logos/companies/king-sports-management.png',
  "Kulti Madad Foundation": '/logos/companies/kulti-madad-foundation.png',
  "Vedricx Global": '/logos/companies/vedricx-global.png',
  "S'Decor": '/logos/companies/s-decor.png',
  "SDLS Logistics": '/logos/companies/sdls-logistics.png',
  "Deep Furniture": '/logos/companies/deep-furniture.png',
  "Eureka": '/logos/companies/eureka.svg',
  "Thunder Motors": '/logos/companies/thunder-motors.png',
  "Brill Rooms": '/logos/companies/brill-rooms.png',
};

/** Wordmark-only logos: drawn on a wider plate so the name stays legible. */
export const WIDE_LOGOS = new Set(['/logos/companies/tata-steel.svg', '/logos/companies/indorama.svg', '/logos/companies/edominer.png', '/logos/companies/ewards.png', '/logos/companies/baazar-kolkata.png', '/logos/companies/fest5.png', '/logos/companies/rupam-jewellers.png', '/logos/companies/archetive-visuals.png', '/logos/companies/east-india-pharmaceutical.png', '/logos/companies/jindal-projects-engineers.png', '/logos/companies/sdls-logistics.png', '/logos/companies/eureka.svg', '/logos/companies/thunder-motors.png']);

/** Organisations ranked by number of interns, then name. */
export const INTERN_COMPANIES = Object.entries(
  INTERNSHIPS.reduce<Record<string, number>>((acc, i) => ({ ...acc, [i.company]: (acc[i.company] ?? 0) + 1 }), {}),
)
  .map(([name, count]) => ({ name, count, logo: COMPANY_LOGOS[name] as string | undefined }))
  .sort((a, b) => b.count - a.count || Number(!!b.logo) - Number(!!a.logo) || a.name.localeCompare(b.name));

export const INTERN_DOMAINS = ['Marketing', 'Sales', 'HR', 'Finance', 'Analytics', 'Operations', 'Research'].filter((d) =>
  INTERNSHIPS.some((i) => i.domain === d),
);

/** Two-letter monogram for organisations without a logo. */
export const monogram = (s: string) =>
  s.replace(/[^A-Za-z0-9 ]/g, ' ').split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]).join('').toUpperCase();
