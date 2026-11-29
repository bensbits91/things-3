import { auth0 } from '@/lib/auth0';
import { /* NextRequest, */ NextResponse } from 'next/server';

export async function GET(/* req: NextRequest */) {
   try {
      const session = await auth0.getSession();
      if (!session) {
         return NextResponse.json(
            { error: 'No active session found' },
            { status: 401 }
         );
      }

      const {
         user: { userUuid }
      } = session;

      return NextResponse.json({ userUuid }, { status: 200 });
   } catch (error) {
      console.error('Error fetching session:', error);
      return NextResponse.json(
         { error: 'Failed to fetch session' },
         { status: 500 }
      );
   }
}
