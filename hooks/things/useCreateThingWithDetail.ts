import { fetchDetailByExternalId, useCreateDetail } from '@/hooks/details';
import { useCreateThing } from '@/hooks/things/useCreateThing';
import { Detail } from '@/types/Detail';
import { CreateThingData } from '@/types/Thing';
import { Types } from 'mongoose';

export function useCreateThingWithDetail(userUuid: string) {
   const { mutate: createDetail } = useCreateDetail();
   const { mutate: createThing } = useCreateThing(userUuid);

   const createThingWithDetail = async (
      detailData: Detail,
      thingData: Omit<CreateThingData, 'detail_id'>
   ) => {
      const {
         external_id
         // name,
         // type,
         // external_data,
         // country,
         // date,
         // description,
         // genres,
         // language,
         // main_image_url,
         // people
      } = detailData;
      const detail = await fetchDetailByExternalId(external_id);

      let detailId = detail?._id;

      if (!detailId) {
         // Create the detail if it doesn't exist
         const newDetail = await new Promise<Detail>((resolve, reject) => {
            createDetail(
               { ...detailData },
               {
                  onSuccess: resolve,
                  onError: reject
               }
            );
         });
         detailId = newDetail.id;
      }

      // Create the thing with the detail_id
      createThing({ ...thingData, detail_id: detailId ? new Types.ObjectId(detailId) : undefined });
   };

   return { createThingWithDetail };
}
