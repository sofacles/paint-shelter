import MessagePoster from '@/app/confirm-donor-email/message-poster'
//prevent this page from being prerendered, since it requires props
export const dynamic = 'force-dynamic'

const home = async ({ searchParams }: {
  searchParams: Promise<{
    email?: string,
    token?: string,
    paintId?: string,
    zipCode: string
  }>
}) => {
  const { token, paintId, email } = await searchParams;
  if (!token || token.length < 12 || !paintId || paintId.length < 12 || !email || email.length < 4) {
    return <div className="px-6 py-4 h-screen" id="confirm-email-ssr">
      <p>Invalid request</p>
    </div>
  }

  return <div className="flex flex-col pt-10 items-center h-screen">
    <MessagePoster token={token} paintId={paintId} />
  </div>

};

export default home;
