'use client'
import { useContext, useState } from "react";

import { ColorPixel } from "./color-pixel";
import ComplementaryColor from '@/lib/opposite-color';
import ThirdColorControl from "@/app/give-away/third-color/third-color-control";
import { ThirdColorContext } from "@/app/give-away/third-color/third-color-context";
import { WizardContext } from "@/app/give-away/wizard-context";


import "@/app/app.css"
import "@/app/give-away/color-picker/color-picker.css"

export type ColorPickerProps = {
  onColorChosen: (color: string) => void;
};
const ColorPicker = ({ onColorChosen }: ColorPickerProps) => {
  const COLOR_MAX = 15;
  const { dispatch } = useContext(WizardContext);
  const { blueValue, setBlueValue, isDefault, setIsDefault } =
    useContext(ThirdColorContext);

  // Each row will have all the possible values of green for the given value of red
  const rows = [];
  const onNewValue = (color: string) => {
    onColorChosen(color);
    setBlueValue({ ...blueValue, selectedHexValue: color });
    setIsDefault(false);
  };

  for (let rValue = COLOR_MAX; rValue >= 0; rValue--) {
    let cells = [];
    for (let gValue = 0; gValue <= COLOR_MAX; gValue++) {
      cells.push(
        <ColorPixel
          updateSelectedValue={onNewValue}
          r={rValue}
          g={gValue}
          b={blueValue.thirdColorLevel}
          key={"" + rValue + gValue}
        />
      );
    }
    rows.push(
      <div key={rValue} className="color-row">
        {cells}
      </div>
    );
  }

  let selectedColorStyle = {
    backgroundColor: "#" + blueValue.selectedHexValue,
    color: "#333"
  };

  let okBtnStyle = {
    backgroundColor: isDefault ? "" : `#${blueValue.selectedHexValue}`,
    color: isDefault
      ? "black"
      : `#${ComplementaryColor(blueValue.selectedHexValue)}`,
  };

  const [isEditing, setIsEditing] = useState(false);
  if (!isEditing) {
    return (
      <div className="flex flex-wrap">
        <span className="w-1/3 flex justify-end p-2">
          {/* This is where the two elements get exchanged  */}
          {isDefault ? (<label
            className="block text-sm  text-gray-900 dark:text-white"
            htmlFor="name"
          >
            Pick a color:
          </label>) : (<label
            style={{ color: `#${blueValue.selectedHexValue}` }}>
            {!isDefault && `#${blueValue.selectedHexValue}`}
          </label>)}
        </span>
        <div className="w-2/3 flex">
          <button
            className="border border-emerald-800 bg-emerald-300 text-emerald-800  hover:bg-emerald-100 px-1 text-xs font-medium rounded-md"
            data-testid="open-color-picker-btn"

            onClick={(e) => {
              e.stopPropagation();
              e.preventDefault();
              setIsEditing(true);
              dispatch({ type: "SET_FILE_UPLOAD_VISIBLE", cargo: "false" })
            }}
          >
            Color picker
          </button>

        </div>


      </div>
    );
  }

  return (
    <div className="border-emerald-600 border-2 rounded-md flex flex-col py-6">
      <div className="flex flex-col items-center h-64 p-2">
        <div className="flex flex-row">
          <div>
            <div>{rows}</div>
          </div>
          <ThirdColorControl />
        </div>
        <div className="flex flex-row w-full my-6">
          <div
            className={`w-1/2 flex text-m justify-end mr-5`}
          >
            RGB: #{blueValue.selectedHexValue}
          </div>
          <div className="w-1/2" style={selectedColorStyle}></div>
        </div>
        <div className="flex justify-center">
          <button
            style={okBtnStyle}
            className={`${isDefault ? "bg-green-300" : ""
              } px-8 rounded-md hover:bg-emerald-100`}
            onClick={(e) => {
              e.stopPropagation();
              e.preventDefault();
              setIsEditing(false);
              dispatch({ type: "SET_FILE_UPLOAD_VISIBLE", cargo: "true" })
            }}
          >
            OK
          </button>
          <button
            className="bg-amber-500 px-8 ml-8 rounded-md hover:bg-emerald-100"
            onClick={(e) => {
              e.stopPropagation();
              e.preventDefault();
              setIsEditing(false);
              dispatch({ type: "SET_FILE_UPLOAD_VISIBLE", cargo: "true" })
            }}
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

export default ColorPicker;
