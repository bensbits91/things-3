import dbConnect from '@/lib/db';
import { Detail, DetailDocument } from '@/models/DetailModel';

export async function getDetail(
   type: string,
   externalId: string
): Promise<DetailDocument | null> {
   try {
      await dbConnect();
      return Detail.getDetail(type, externalId);
   } catch (error) {
      console.error('Error fetching detail:', error);
      throw new Error('Failed to fetch detail');
   }
}