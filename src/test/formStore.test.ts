import { describe, it, expect, beforeEach } from 'vitest';
import { useFormStore } from '../store/formStore';

describe('formStore', () => {
  beforeEach(() => {
    useFormStore.getState().reset();
  });

  it('should have correct initial values', () => {
    const { data } = useFormStore.getState();
    expect(data.phone).toBe('');
    expect(data.firstName).toBe('');
    expect(data.loanAmount).toBe(200);
    expect(data.loanTerm).toBe(10);
  });

  it('setField should update a single field', () => {
    useFormStore.getState().setField('firstName', 'Иван');
    expect(useFormStore.getState().data.firstName).toBe('Иван');
  });

  it('setFields should update multiple fields at once', () => {
    useFormStore.getState().setFields({
      firstName: 'Иван',
      lastName: 'Петров',
      gender: 'male',
    });

    const { data } = useFormStore.getState();
    expect(data.firstName).toBe('Иван');
    expect(data.lastName).toBe('Петров');
    expect(data.gender).toBe('male');
  });

  it('setFields should not overwrite unrelated fields', () => {
    useFormStore.getState().setField('phone', '0991234567');
    useFormStore.getState().setFields({ firstName: 'Анна' });

    const { data } = useFormStore.getState();
    expect(data.phone).toBe('0991234567');
    expect(data.firstName).toBe('Анна');
  });

  it('reset should restore initial values', () => {
    useFormStore.getState().setFields({
      firstName: 'Тест',
      loanAmount: 500,
    });
    useFormStore.getState().reset();

    const { data } = useFormStore.getState();
    expect(data.firstName).toBe('');
    expect(data.loanAmount).toBe(200);
  });
});
