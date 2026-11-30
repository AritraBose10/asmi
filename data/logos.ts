/**
 * Organisation logos: partners, recruiters, accreditations and speaker
 * organisations. Every name shown on the site maps to one ORG key here, so a
 * logo uploaded once in the CMS (/admin → Logos) appears everywhere that
 * organisation is named. With no logo, the name is shown as text, as before.
 */
import { MEDIA, cms } from './media';

export const ORGS: Record<string, string> = {
  ibm: 'IBM',
  'google-cloud': 'Google Cloud',
  aicte: 'AICTE',
  ugc: 'UGC',
  tig: 'Techno India Group',
  tiu: 'Techno India University',
  inti: 'INTI International University',
  ey: 'EY',
  'hdfc-bank': 'HDFC Bank',
  hsbc: 'HSBC',
  'e-intellisense': 'E-Intellisense',
  lifestyle: 'Lifestyle International',
  'coal-india': 'Coal India',
  'star-health': 'Star Health Insurance',
  aptech: 'Aptech',
  powercab: 'Powercab',
  'times-network': 'Times Network',
  'ram-hr': 'RAM HR Consultancy',
  brandigence: 'Brandigence',
  durham: 'Durham University Business School',
  brent: 'London Borough of Brent',
  'deauville-green-awards': 'Deauville Green Awards',
  aws: 'AWS',
  emc: 'EMC Limited',
  appseconnect: 'APPSeCONNECT',
  a4: 'A4 Technologies Solutions',
  icai: 'ICAI',
  vsnb: 'VSNB & Associates',
  'voice-and-verse': 'Voice & Verse',
};

/** Spellings used on the site that differ from the ORGS name. */
const ALIASES: Record<string, string> = {
  'AICTE Approved': 'aicte',
  'AICTE-Approved Programmes': 'aicte',
  'UGC-Recognised Parent University': 'ugc',
  'Techno India University, West Bengal': 'tiu',
  'INTI International University, Malaysia': 'inti',
  'IBM-Powered Curriculum': 'ibm',
  'Google Cloud Partnership': 'google-cloud',
  'Star Health': 'star-health',
  'Lifestyle Intl.': 'lifestyle',
  'Aptech Limited': 'aptech',
  'RAM HR': 'ram-hr',
};
const BY_NAME = new Map<string, string>([
  ...Object.entries(ORGS).map(([k, n]) => [n, k] as [string, string]),
  ...Object.entries(ALIASES),
]);

export const orgKey = (name: string) => BY_NAME.get(name);

/** Uploaded logo for an organisation named on the site, if any. */
export const orgLogo = (name: string) => {
  const k = orgKey(name);
  return k ? cms(MEDIA.logos, k) : undefined;
};
