'use client'
import { useContext, useState } from "react";

import { ColorPixel } from "./color-pixel";
import ComplementaryColor from '@/lib/opposite-color';
import ThirdColorControl from "@/app/give-away/third-color/third-color-control";
import { WizardContext } from "@/app/give-away/wizard-context";
import { RgbContext } from "@/app/give-away/rgb-context-provider";

import "@/app/give-away/color-picker/color-picker.css"

export type ColorPickerProps = {
  onColorChosen: (color: string) => void;
};
const ColorPicker = ({ onColorChosen }: ColorPickerProps) => {
  const COLOR_MAX = 15;
  const { state: wizardState, dispatch } = useContext(WizardContext);
  const { state, dispatch: rgbDispatch } = useContext(RgbContext);
  const { isDefault, selectedHexValue, thirdColorLevel } = state;

  // Each row will have all the possible values of green for the given value of red
  const rows = [];
  const onNewValue = (color: string) => {
    onColorChosen(color);
    rgbDispatch({ type: "UPDATE_SELECTED_RGB", cargo: color })

    rgbDispatch({ type: "UPDATE_IS_DEFAULT", cargo: false })
  };

  for (let rValue = COLOR_MAX; rValue >= 0; rValue--) {
    let cells = [];
    for (let gValue = 0; gValue <= COLOR_MAX; gValue++) {
      cells.push(
        <ColorPixel
          updateSelectedValue={onNewValue}
          r={rValue}
          g={gValue}
          b={thirdColorLevel}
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
    backgroundColor: "#" + selectedHexValue,
    color: "#333"
  };

  const [isEditing, setIsEditing] = useState(false);
  if (!isEditing) {
    return (
      <div className="flex flex-wrap">
        {isDefault && <>
          <span className="w-1/3 flex justify-end p-2">
            <label
              className="block text-sm  text-gray-900 dark:text-white"
              htmlFor="name"
            >
              Pick a color:
            </label>
          </span>
          <div className="w-2/3 flex">
            <button
              className="border bg-emerald-300 text-black  hover:bg-emerald-100 px-1 text-xs font-medium rounded-md"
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
        </>
        }

        {!isDefault &&
          <div className="flex flex-col flex-1 md:flex-row justify-around">
            <div className="flex flex-col items-center flex-1">
              <div id="color-swatch" className="border h-30 rounded-md w-30" style={{ background: `#${selectedHexValue}` }}></div>
              <div className="flex w-40 py-1 justify-around">
                <label className="py-1 px-2" htmlFor="color-swatch">{`#${selectedHexValue}`}</label>
                <button className="active:bg-emerald-100 hover:rounded-md py-1 px-2 hover:bg-emerald-300" onClick={(e) => {
                  setIsEditing(true);
                }}>edit</button></div>
            </div>

          </div>
        }
      </div>
    );
  }

  return (
    <div className="border-emerald-600 border-2 rounded-md flex flex-col py-6">
      <div className="flex flex-col items-center flex-1 p-2">
        <div className="flex flex-row">
          <div>
            <div>{rows}</div>
          </div>
          <ThirdColorControl />
        </div>
        <div className="flex flex-row items-center w-full my-6" data-testid="rgb-display">
          <div
            className={`w-1/2 flex text-m justify-end mr-5`}
          >
            RGB #{selectedHexValue}
          </div>
          <div className="flex-1">
            <div style={selectedColorStyle} className="w-16 h-8 border-2 border-indigo-600 rounded-xl"></div>
          </div>
        </div>
        <div className="flex justify-center mb-8">
          <button
            disabled={isDefault}
            className="bg-emerald-300 border text-sm enabled:hover:bg-emerald-100
             text-black border-emerald-800 p-2 rounded-md disabled:opacity-50"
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
            className="bg-amber-500 px-8 ml-8 rounded-md border hover:bg-emerald-100 dark:text-gray-900"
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
