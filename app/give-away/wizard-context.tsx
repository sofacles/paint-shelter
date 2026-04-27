import { createContext, Dispatch, useReducer } from "react";

const initialState = {
    colorPickerActive: false,
}

type WizardStateType = typeof initialState;
export type ActionType = {
    type: string;
    cargo: string;
}

function reducer(state: WizardStateType, action: ActionType) {
    switch (action.type) {
        case "SET_FILE_UPLOAD_VISIBLE": {
            return {
                ...state,
                colorPickerActive: action.cargo == "false"
            }
        }
        default: {
            return state
        }

    }
}

export type WizardContextType = { state: WizardStateType, dispatch: Dispatch<ActionType> }
export const WizardContext = createContext<WizardContextType>(
    {
        state: initialState,
        dispatch: (arg) => undefined
    });

export const WizardProvider = (props: { children: React.ReactNode }) => {

    const [state, dispatch] = useReducer(reducer, initialState)


    return <WizardContext.Provider value={{ state, dispatch }} >{props.children}</WizardContext.Provider>
}
