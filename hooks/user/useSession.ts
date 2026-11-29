import { useQuery, useQueryClient } from '@tanstack/react-query';

export function useSession() {
   const queryClient = useQueryClient();

   const {
      data: userUuid,
      isLoading,
      isError
   } = useQuery<string | null>({
      queryKey: ['user', 'session'],
      queryFn: async () => {
         // Check if userUuid is already cached
         const cachedData = queryClient.getQueryData<{ userUuid: string }>([
            'user',
            'session'
         ]);
         if (cachedData?.userUuid) {
            return cachedData.userUuid;
         }

         // Fetch session data from the API route
         const response = await fetch('/api/auth/session');
         if (!response.ok) {
            if (response.status === 401) {
               // Redirect to login page if no session is found
               window.location.href = '/auth/login';
               return null;
            }
            throw new Error('Failed to fetch session');
         }

         const { userUuid } = await response.json();

         // Cache the userUuid in TanStack Query
         queryClient.setQueryData(['user', 'session'], { userUuid });

         return userUuid;
      },
      staleTime: 1000 * 60 * 60 * 5 // Cache is fresh for 5 hours
   });

   return { userUuid, isLoading, isError };
}
