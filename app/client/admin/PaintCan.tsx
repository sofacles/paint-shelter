import { useRef } from "react";
import BTD from "./BorderedTableCell";
import type { AdminPaintType } from "@/lib/types";

interface AdminPaintCanProps {
  paint: AdminPaintType
  onDelete: (id: string) => void;
}

export const PaintCan = (props: AdminPaintTypeCanProps) => {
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

  const deletePaint = () => {
    fetch(`/api/admin/paints?id=${paint._id}`, { method: "DELETE" })
      .then((x) => {
        return x.json();
      })
      .then((resp) => {
        if (resp.data.result === "success") {
          onDelete(paint._id);
        }
      });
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
      <BTD title={paint.emailRef}>{`...${paint.emailRef.slice(
        -6
      )}`}</BTD>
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
          onClick={deletePaint}
        >
          delete
        </button>
      </BTD>
    </tr>
  );
};
