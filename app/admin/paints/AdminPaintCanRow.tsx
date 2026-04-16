//TODO: rename to AdminPaintCanRow?
import BTD from "@/app/admin/BorderedTableCell";
import type { AdminPaintType } from '@/lib/types'


const AdminPaintCanRow = (props: { paint: AdminPaintType }) => {
    const { paint } = props;
    const imgStyle = {
        height: "90%",
    };

    const rgbStyle = {
        backgroundColor: `#${paint.rgb}`,
        height: "30px",
        width: "160px",
    };


    return (
        <tr data-testid={`tr-paint._id`}>
            <BTD>{paint.name}</BTD>

            <BTD>
                {paint.imageName ? (
                    <img alt="paint color" style={imgStyle} src={paint.imageName} />
                ) : (
                    <div style={rgbStyle} />
                )}
            </BTD>
            <BTD>{paint.email}</BTD>
            <BTD>
                email confirmed?
                <input
                    className="ml-2"
                    type="checkbox"
                    defaultChecked={paint.emailConfirmed}
                />
            </BTD>
            <BTD>
                <button
                    className="bg-emerald-400 border-2 rounded-md p-1  hover:border-red-500"
                >
                    delete
                </button>
            </BTD>
        </tr>
    );
};


export default AdminPaintCanRow;