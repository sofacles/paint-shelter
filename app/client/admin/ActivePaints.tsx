'use client'
import { PaintCan } from "./PaintCan";
import Admin from "./Admin";
import type { AdminPaintType } from "@/lib/types";

type ActivePaintsProps = {
  paints: Array<AdminPaintType>
}
const ActivePaints = (props: ActivePaintsProps) => {

  const { paints } = props;
  const handleDelete = (id: string) => { }

  let thePaints = paints.map((chip) => {
    return <PaintCan key={chip._id} paintUnit={chip} onDelete={handleDelete} />;
  });

  return (
    <div>
      <Admin />
      <span>ActivePaints on the client</span>
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Image</th>
            <th>donor PWE</th>
            <th>Email confirmed</th>
            <th>Commands</th>
          </tr>
        </thead>
        <tbody>{thePaints}</tbody>
      </table>
    </div>
  );
};

export default ActivePaints;
