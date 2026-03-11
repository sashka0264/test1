import { create } from 'zustand';

export interface FormData {
  phone: string;
  firstName: string;
  lastName: string;
  gender: string;
  workplace: string;
  address: string;
  loanAmount: number;
  loanTerm: number;
}

interface FormStore {
  data: FormData;
  setField: <K extends keyof FormData>(field: K, value: FormData[K]) => void;
  setFields: (fields: Partial<FormData>) => void;
  reset: () => void;
}

const initialData: FormData = {
  phone: '',
  firstName: '',
  lastName: '',
  gender: '',
  workplace: '',
  address: '',
  loanAmount: 200,
  loanTerm: 10,
};

export const useFormStore = create<FormStore>((set) => ({
  data: { ...initialData },

  setField: (field, value) =>
    set((state) => ({
      data: { ...state.data, [field]: value },
    })),

  setFields: (fields) =>
    set((state) => ({
      data: { ...state.data, ...fields },
    })),

  reset: () => set({ data: { ...initialData } }),
}));
