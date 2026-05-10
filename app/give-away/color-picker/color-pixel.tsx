'use client'

import { useContext } from "react";
import "@/app/app.css"
import { RgbContext } from "@/app/give-away/rgb-context-provider";
import ComplementaryColor from "./opposite-color";
import { RGB } from "@/lib/types";

const HexValues = [
  "0",
  "1",
  "2",
  "3",
  "4",
  "5",
  "6",
  "7",
  "8",
  "9",
  "A",
  "B",
  "C",
  "D",
  "E",
  "F",
];

export interface ColorPixelProps extends RGB {
  updateSelectedValue: (color: string) => void;
}

const ColorPixel = ({ r, g, b, updateSelectedValue }: ColorPixelProps) => {
  const hexValue = HexValues[r] + HexValues[g] + HexValues[b];
  const { state, dispatch } = useContext(RgbContext);
  const { selectedHexValue } = state;
  let style = {
    backgroundColor: "#" + hexValue,
    border: `1px solid #${hexValue}`,
  };

  if (selectedHexValue === hexValue + "") {
    style.border = `1px solid #${ComplementaryColor(hexValue)}`;
  }

  return (
    <div
      data-testid={`pixel-${hexValue}`}
      className="color-pixel"
      onClick={() => {
        dispatch({ type: "UPDATE_SELECTED_RGB", cargo: hexValue })
        updateSelectedValue(hexValue);
      }}
      style={style}
    />
  );
};

export { ColorPixel };
