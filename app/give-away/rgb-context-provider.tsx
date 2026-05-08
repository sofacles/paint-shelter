import {
  createContext,
  Dispatch,
  PropsWithChildren,
  useReducer,
  useState,
} from "react";

import type { Action } from "@/lib/types";
import { OppositeHexColor } from "@/app/give-away/color-picker/opposite-color"

export type RgbStateType = {
  thirdColorLevel: number;
  selectedHexValue: string;
  oppositeHexColor: string;
  isDefault: boolean;
}

const initialState = {
  thirdColorLevel: 7,
  selectedHexValue: "777",
  oppositeHexColor: "FFF",
  isDefault: true,
};


function reducer(state: RgbStateType, action: Action) {
  switch (action.type) {
    case "UPDATE_THIRD_COLOR_VALUE": {
      return {
        ...state,
        thirdColorLevel: Number(action.cargo)
      }
    }
    case "UPDATE_SELECTED_RGB": {
      return {
        ...state,
        selectedHexValue: String(action.cargo),
        oppositeHexColor: OppositeHexColor(String(action.cargo))
      }
    }
    case "UPDATE_IS_DEFAULT": {
      return {
        ...state,
        isDefault: Boolean(action.cargo)
      }
    }
    default: return state;
  }
}

export type RgbContextType = {
  state: RgbStateType;
  dispatch: (a: Action) => void
}

const RgbContext = createContext<RgbContextType>({
  state: initialState,
  dispatch: (_state) => undefined
});

const RgbProvider = ({ children }: PropsWithChildren) => {
  const [state, dispatch] = useReducer(reducer, initialState)
  return (
    <RgbContext.Provider
      value={{ state, dispatch }}
    >
      {children}
    </RgbContext.Provider>
  );
};

export { RgbContext, RgbProvider };
