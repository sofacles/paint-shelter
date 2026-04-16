import { useRef } from "react";
import BTD from "./BorderedTableCell";
import type { AdminPaintType } from "@/lib/types";
import { deletePaint } from "@/api/paint";

interface AdminPaintCanProps {
  paint: AdminPaintType
  onDelete: (id: string) => void;
}

export const AdminPaintCanRow = (props: AdminPaintTypeCanProps) => {
  const { paint, onDelete } = props;
  const emailConfirmedRef = useRef<HTMLInputElement>(null);
  const imgStyle = {
    height: "90%",
  };

  if (!paint || !paint.rgb) {
    debugger;
  }
  const rgbStyle = {
    backgroundColor: `#${paint.rgb}`,
    height: "30px",
    width: "160px",
  };

  const updateEmailConfirmed = () => {
    fetch("/api/admin/paints", {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        emailConfirmed: emailConfirmedRef.current?.checked,
        _id: paint._id,
      }),
    }).then((x) => {
      if (x.status === 204) {
        return true;
      }
      return false;
    });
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
          ref={emailConfirmedRef}
          defaultChecked={paint.emailConfirmed}
          onChange={updateEmailConfirmed}
        />
      </BTD>
      <BTD>
        <button
          className="bg-emerald-400 border-2 rounded-md p-1  hover:border-red-500"
          onClick={async (e) => {
            debugger;
            const a = await deletePaint(paint._id)
            debugger;
          }}
        >
          delete
        </button>
      </BTD>
    </tr>
  );
};
