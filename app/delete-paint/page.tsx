import DeletePaintForm from '@/app/delete-paint/delete-paint-form'

export type DeletePaintFormSsrProps = { searchParams: Promise<{ paintId: string, token: string }> }

const DeletePaint = async (props: DeletePaintFormSsrProps) => {
    const { paintId, token } = await props.searchParams;
    return <DeletePaintForm paintId={paintId} token={token} />
}

export default DeletePaint;