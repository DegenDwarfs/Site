
import React from "react";
import { NavigationButton } from "../buttons/NavigationButtons";
import { NavigationProps } from "../sections/Mint";

export function SectionLinks(props: NavigationProps): React.ReactElement {
  return(
    <div className="header-links" >
      <NavigationButton name="Story" buttonClicked={props.buttonClicked}/> 
      <NavigationButton name="Roadmap" buttonClicked={props.buttonClicked} />
      <NavigationButton name="Team" buttonClicked={props.buttonClicked} />
      <NavigationButton name="Dwarfs" buttonClicked={props.buttonClicked} />
    </div>
  )
}