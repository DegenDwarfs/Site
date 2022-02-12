import React from "react";

// import { MintForm } from "../forms/MintForm";
import background from "../../resources/images/cave_landscape.png";
import door from "../../resources/images/door.png";
import { NavigationButton } from "../buttons/NavigationButtons";

export interface NavigationProps {
  buttonClicked: (name: string) => void;
}

export function Mint(props: NavigationProps): React.ReactElement {
  return(
    <div className="background-wrapper">
      <img
        className="background-img"
        id="background-img"
        alt="background-img"
        src={background}
      />
      <div 
        className="stalactites-img"
        id="stalactites-img"
      />
      <div className={ "navigation-links" }>
        <NavigationButton name="Story" buttonClicked={props.buttonClicked}/>
        <NavigationButton name="Roadmap" buttonClicked={props.buttonClicked} />
        <NavigationButton name="Team" buttonClicked={props.buttonClicked} />
        <NavigationButton name="Dwarfs" buttonClicked={props.buttonClicked} />
      </div>
      <img 
        className="mint-door-img"
        id="door-img"
        alt="door-img"
        src={door}
      />
    </div>
  )
}
