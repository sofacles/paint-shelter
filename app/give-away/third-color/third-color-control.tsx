import { CSSProperties, SyntheticEvent, useContext } from "react";
import { RgbContext } from "@/app/give-away/rgb-context-provider";
import Arrow from "./arrow";

const ThirdColorControl = () => {
  const { state, dispatch } = useContext(RgbContext);
  const { isDefault, selectedHexValue, thirdColorLevel } = state;

  const MAX_COLOR = 15;
  const upClick = (event: SyntheticEvent<HTMLElement>) => {
    event.preventDefault();
    dispatch({ type: "UPDATE_IS_DEFAULT", cargo: false })
    const oldBlu = parseInt(isDefault ? "7" : selectedHexValue[2], 16);
    if (thirdColorLevel < MAX_COLOR) {
      let newBlu = oldBlu + 1;
      dispatch({ type: "UPDATE_SELECTED_RGB", cargo: selectedHexValue.substring(0, 2) + newBlu.toString(16).toUpperCase() })
      dispatch({ type: "UPDATE_THIRD_COLOR_VALUE", cargo: newBlu })
    }
    return false;
  };

  const downClick = (event: SyntheticEvent<HTMLElement>) => {
    event.preventDefault();
    dispatch({ type: "UPDATE_IS_DEFAULT", cargo: false })
    const oldBlu = parseInt(isDefault ? "7" : selectedHexValue[2], 16);
    if (thirdColorLevel > 0) {
      let newBlu = oldBlu - 1;
      dispatch({ type: "UPDATE_SELECTED_RGB", cargo: selectedHexValue.substring(0, 2) + newBlu.toString(16).toUpperCase() })
      dispatch({ type: "UPDATE_THIRD_COLOR_VALUE", cargo: newBlu })
    }
    return false;
  };

  const sliderContainerStyle = {
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    marginLeft: "10px",
    position: "relative",
  };

  return (
    <div style={sliderContainerStyle as CSSProperties}>
      <div title="increase blue" onMouseDown={upClick} onTouchStart={upClick}>
        <Arrow direction="up" text="+" />
      </div>
      <div className="text-xs">blue</div>
      <div
        title="decrease blue"
        onMouseDown={downClick}
        onTouchStart={downClick}
      >
        <Arrow direction="down" text="-" />
      </div>
    </div>
  );
};

//<div>Icons made by <a href="https://www.flaticon.com/authors/dave-gandy" title="Dave Gandy">Dave Gandy</a> from <a href="https://www.flaticon.com/"             title="Flaticon">www.flaticon.com</a></div>
export default ThirdColorControl;
