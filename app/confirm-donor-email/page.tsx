import mongoClientConnection from '@/lib/dbAccess'
import { ObjectId } from 'mongodb';
//prevent this page from being prerendered, since it requires props
export const dynamic = 'force-dynamic'

const home = async ({ searchParams }: { searchParams: Promise<{ email?: string, token?: string, paintId?: string }> }) => {
  const { token, paintId, email } = await searchParams;
  if (!token || token.length < 12 || !paintId || paintId.length < 12 || !email || email.length < 4) {
    return <div className="px-6 py-4" id="confirm-email-ssr">
      <p>Invalid request</p>
    </div>
  }
  const client = await mongoClientConnection
  const db = client.db('paints');
  //see if the slug matches the token
  const updatedPersonWithEmail = await db.collection('personsWithEmails').findOneAndUpdate(
    { email, secret: token },
    { $set: { emailConfirmed: true } },
    { returnDocument: 'after' });

  if (updatedPersonWithEmail == null) {
    return (
      <div className="px-6 py-4 h-screen">
        <p>We were unable to find your user profile</p>
      </div>
    )
  } else {

    const thisPaint = await db.collection('paintCans').findOneAndUpdate(
      { _id: new ObjectId(paintId) },
      { $set: { emailConfirmed: true } },
      { returnDocument: 'after' })

    if (thisPaint === null) {
      return (
        <div className="px-6 py-4 h-screen">
          <p>We were unable to find that paint</p>
        </div>
      )
    }
    return (
      <div className="px-6 py-8 h-screen" id="confirm-email-ssr">
        <h2 className="text-2xl">Email confirmed, thank you!</h2>
      </div>
    );
  }
};

export default home;
