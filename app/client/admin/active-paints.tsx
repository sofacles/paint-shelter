'use client'

import { useRouter } from "next/navigation";
import { AdminPaintCanRow } from "./admin-paint-can-row";
import type { AdminPaintType } from "@/lib/types";

type ActivePaintsProps = {
  paints: Array<AdminPaintType>
}
const ActivePaints = (props: ActivePaintsProps) => {
  const { paints } = props;
  const router = useRouter();
  const handleDelete = (id: string) => {
    debugger;
    router.refresh()
  }

  let thePaints = paints.map((chip) => {
    return <AdminPaintCanRow key={chip._id} paint={chip} onDelete={handleDelete} />;
  });

  return (
    <div>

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
