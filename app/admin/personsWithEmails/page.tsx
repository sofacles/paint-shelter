import mongoClientConnection from '@/lib/dbAccess'

const Page = async () => {
    const client = await mongoClientConnection
    const db = client.db('paints')
    const allPWEs = await db.collection('personsWithEmails').find({}).toArray();

    return (
        <div id="admin-layout" className="h-screen">
            <table>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Email</th>
                        <th>Email Confirmed</th>
                    </tr>
                </thead>
                <tbody>{allPWEs.map((pwe) => (
                    <tr key={pwe._id.toString()}>
                        <td>{pwe._id.toString()}</td>
                        <td>{pwe.email}</td>
                        <td>{pwe.emailConfirmed ? 'Yes' : 'No'}</td>
                    </tr>
                ))}</tbody>
            </table>
        </div>
    );
};

export default Page;
