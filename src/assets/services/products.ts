import { useQuery } from "@tanstack/react-query";
import api from "./api";

export const useGetProductQuery = (select: string, search: string, skip: number) => {
  return useQuery({
    queryKey: ['product', select, search, skip], 
    queryFn: () => {
      const path = search ? `/products/search` : `/products`;
      
      return api.get(path, {
        params: {
          q: search || undefined,
          sortBy: select || undefined,
          order: select ? 'asc' : undefined,
          limit: 9,
          skip: skip
        }
      });
    }
  });
};
export const useGetSingleProductQuery = (id: number | null) => {
  return useQuery({
    queryKey: ['product', id],
    queryFn: () => api.get(`/products/${id}`).then(res => res.data),
    enabled: !!id,
  });
};