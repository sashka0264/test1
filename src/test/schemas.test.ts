import { describe, it, expect } from 'vitest';
import { step1Schema, step2Schema, step3Schema } from '../validation/schemas';

describe('step1Schema', () => {
  it('should pass with valid data', () => {
    const result = step1Schema.safeParse({
      phone: '0991 234 567',
      firstName: 'Иван',
      lastName: 'Петров',
      gender: 'male',
    });
    expect(result.success).toBe(true);
  });

  it('should fail when phone is too short', () => {
    const result = step1Schema.safeParse({
      phone: '099',
      firstName: 'Иван',
      lastName: 'Петров',
      gender: 'male',
    });
    expect(result.success).toBe(false);
  });

  it('should fail when firstName is empty', () => {
    const result = step1Schema.safeParse({
      phone: '0991 234 567',
      firstName: '',
      lastName: 'Петров',
      gender: 'male',
    });
    expect(result.success).toBe(false);
  });

  it('should fail when gender is not selected', () => {
    const result = step1Schema.safeParse({
      phone: '0991 234 567',
      firstName: 'Иван',
      lastName: 'Петров',
      gender: '',
    });
    expect(result.success).toBe(false);
  });
});

describe('step2Schema', () => {
  it('should pass with valid data', () => {
    const result = step2Schema.safeParse({
      workplace: 'smartphones',
      address: 'ул. Пушкина, д. 10',
    });
    expect(result.success).toBe(true);
  });

  it('should fail when workplace is empty', () => {
    const result = step2Schema.safeParse({
      workplace: '',
      address: 'ул. Пушкина, д. 10',
    });
    expect(result.success).toBe(false);
  });

  it('should fail when address is empty', () => {
    const result = step2Schema.safeParse({
      workplace: 'smartphones',
      address: '',
    });
    expect(result.success).toBe(false);
  });
});

describe('step3Schema', () => {
  it('should pass with valid range values', () => {
    const result = step3Schema.safeParse({
      loanAmount: 500,
      loanTerm: 20,
    });
    expect(result.success).toBe(true);
  });

  it('should pass with min boundary values', () => {
    const result = step3Schema.safeParse({
      loanAmount: 200,
      loanTerm: 10,
    });
    expect(result.success).toBe(true);
  });

  it('should pass with max boundary values', () => {
    const result = step3Schema.safeParse({
      loanAmount: 1000,
      loanTerm: 30,
    });
    expect(result.success).toBe(true);
  });

  it('should fail when loanAmount is below minimum', () => {
    const result = step3Schema.safeParse({
      loanAmount: 100,
      loanTerm: 15,
    });
    expect(result.success).toBe(false);
  });

  it('should fail when loanTerm exceeds maximum', () => {
    const result = step3Schema.safeParse({
      loanAmount: 500,
      loanTerm: 31,
    });
    expect(result.success).toBe(false);
  });
});
