import { describe, expect, it } from 'vitest';
import {
  SELF_EMPLOYED_COMPANY,
  validateRegistration,
} from '@/lib/registeremp/empregistration';

const registration = {
  teamName: 'Working Team',
  company: SELF_EMPLOYED_COMPANY,
  referralSource: 'Social Media',
  members: [{ name: 'Taylor Member', email: 'taylor@example.com', phone: '9876543210' }],
  consent: true,
};

describe('employee registration company', () => {
  it('accepts self-employed registrations without a company name', () => {
    expect(validateRegistration(registration)).toMatchObject({
      ok: true,
      value: { company: SELF_EMPLOYED_COMPANY },
    });
  });

  it('requires a company name when the registrant is not self-employed', () => {
    expect(validateRegistration({ ...registration, company: '' })).toMatchObject({
      ok: false,
      errors: { company: 'Company name must be 2 to 120 characters and contain only letters and spaces' },
    });
  });
});
