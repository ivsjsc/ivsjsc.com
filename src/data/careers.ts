import type { Career } from '../types/content';
import type { Locale } from '../i18n/ui';

/**
 * Production Career Data Source.
 * 
 * CONTENT GOVERNANCE RULE:
 * Only verified, publicly approved, and active recruitment openings
 * (verificationState === 'verified' && isPublic === true && applicationStatus === 'open')
 * may be included in this publication source.
 * 
 * Sample, demo, or draft competency profiles are strictly quarantined in
 * src/data/fixtures/careers.ts and must never be exposed as live vacancies.
 * 
 * Currently, there are ZERO active verified public openings.
 */
export const careersData: Record<Locale, Career[]> = {
  vi: [],
  en: [],
};
