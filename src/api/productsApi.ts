import httpClient from './httpClient';

export const fetchCategories = async (): Promise<string[]> => {
  const { data } = await httpClient.get<string[]>('/products/category-list');
  return data;
};

interface AddProductPayload {
  title: string;
}

interface AddProductResponse {
  id: number;
  title: string;
}

export const submitLoanApplication = async (
  payload: AddProductPayload
): Promise<AddProductResponse> => {
  const { data } = await httpClient.post<AddProductResponse>(
    '/products/add',
    payload
  );
  return data;
};
