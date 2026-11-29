// import { auth0 } from '@/lib/auth0';
import { SearchView } from '@/views';

export default async function SearchPage() {
   // const session = await auth0.getSession();
   // if (!session) {
   //    return (
   //       <div>
   //          <a href="/auth/login">Log in</a>
   //       </div>
   //    );
   // }

   // const {
   //    user: { userUuid }
   // } = session;

   // todo: consider using useSession() hook to fetch userUuid
   // in a client component when it's needed
   return <SearchView /*  userUuid={userUuid} */ />;
}
