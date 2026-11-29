import { useMutation } from '@tanstack/react-query';
import { Detail } from '@/types/Detail';

export function useCreateDetail() {
   // todo: is it bad to use Detail for both return and input?
   const createDetail = useMutation<Detail, Error, Detail>({
      mutationFn: async (newDetail: Detail) => {
         const response = await fetch('/api/details', {
            method: 'POST',
            headers: {
               'Content-Type': 'application/json'
            },
            body: JSON.stringify(newDetail)
         });

         if (!response.ok) {
            throw new Error('Failed to create detail');
         }

         return response.json();
      }
   });

   return createDetail;
}
