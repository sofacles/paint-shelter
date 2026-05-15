import { useRef } from "react";
import BTD from "./bordered-table-cell";
import type { AdminPaintType } from "@/lib/types";


interface AdminPaintCanProps {
  paint: AdminPaintType
  onDelete: (id: string) => void;
}

export const AdminPaintCanRow = (props: AdminPaintCanProps) => {
  const { paint, onDelete } = props;
  const emailConfirmedRef = useRef<HTMLInputElement>(null);
  const imgStyle = {
    height: "90%",
  };

  const rgbStyle = {
    backgroundColor: `#${paint.rgb}`,
    height: "30px",
    width: "160px",
  };

  const updateEmailConfirmed = () => {
    fetch("/api/admin/confirm-donor-email", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        emailConfirmed: emailConfirmedRef.current?.checked,
        paintId: paint._id,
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
            const fd = new FormData()
            fd.append("paintID", paint._id)
            fd.append("token", paint.token)

            const a = await fetch("/api/paint", { method: "DELETE", body: fd })
            if (a.ok) {
              onDelete(paint._id)
            } else {
              alert("delete didn't work")
            }

          }}
        >
          delete
        </button>
      </BTD>
    </tr>
  );
};
