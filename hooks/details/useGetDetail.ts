import { useQuery } from '@tanstack/react-query';
import { Detail } from '@/types/Detail';

export async function fetchDetailByExternalId(
   externalId: string
): Promise<Detail | null> {
   const response = await fetch(`/api/details?external_id=${externalId}`);
   if (!response.ok) {
      if (response.status === 404) return null; // Detail not found
      throw new Error('Failed to fetch detail');
   }
   return response.json();
}

export function useGetDetail(externalId: string) {
   return useQuery<Detail | null>({
      queryKey: ['detail', externalId],
      queryFn: () => fetchDetailByExternalId(externalId),
      enabled: !!externalId // Only run the query if externalId is provided
   });
}

// import { useQuery } from '@tanstack/react-query';
// import { Detail } from '@/types/Detail';

// export function useGetDetail(externalId: string) {
//    const getDetails = useQuery<Detail | null>({
//       queryKey: ['detail', externalId],
//       queryFn: async (): Promise<Detail | null> => {
//          const response = await fetch(`/api/details?external_id=${externalId}`);
//          if (!response.ok) {
//             if (response.status === 404) return null; // Detail not found
//             throw new Error('Failed to fetch detail');
//          }
//          return response.json();
//       },
//       staleTime: 1000 * 60 * 60 * 5, // 5 hours
//       enabled: !!externalId // Only run the query if externalId is provided
//    });

//    return { getDetails };
// }
