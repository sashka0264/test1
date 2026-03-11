import { useQuery } from '@tanstack/react-query';
import { fetchCategories } from '../api/productsApi';

/**
 * Хук для получения списка категорий (мест работы).
 * TanStack Query автоматически кэширует результат — повторный запрос
 * не выполняется при возврате на шаг 2 (staleTime: 5 мин).
 */
export const useCategories = () => {
  return useQuery({
    queryKey: ['categories'],
    queryFn: fetchCategories,
    staleTime: 5 * 60 * 1000,
  });
};
