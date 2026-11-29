import dbConnect from '@/lib/db';
import { Detail, DetailDocument, CreateDetailData } from '@/models/DetailModel';

export async function createDetail(
   detailData: CreateDetailData
): Promise<DetailDocument> {
   try {
      await dbConnect();
      return Detail.createDetail(detailData);
   } catch (error) {
      console.error('Error creating detail:', error);
      throw new Error('Failed to create detail');
   }
}
