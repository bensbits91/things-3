import { useMutation, useQueryClient } from '@tanstack/react-query';
import { Thing, CreateThingData } from '@/types/Thing';

export function useCreateThing(userUuid: string) {
   const queryClient = useQueryClient();

   const createThing = useMutation<Thing, Error, CreateThingData>({
      mutationFn: async (newThing: CreateThingData) => {
         const response = await fetch('/api/things', {
            method: 'POST',
            headers: {
               'Content-Type': 'application/json'
            },
            body: JSON.stringify(newThing)
         });

         if (!response.ok) {
            throw new Error('Failed to create thing');
         }

         return response.json();
      },
      onSuccess: () => {
         // Invalidate the 'things' query to refetch the updated list
         queryClient.invalidateQueries({ queryKey: ['things', userUuid] });
      }
   });

   return createThing;
}
