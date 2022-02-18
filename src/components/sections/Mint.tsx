import React, { useState } from "react";

import { NavigationButton } from "../buttons/NavigationButtons";
import background from "../../resources/images/cave_landscape.png";
import background_portrait from "../../resources/images/cave_portrait.png";
import door from "../../resources/images/door.png";
import brazier from "../../resources/images/brazier.png";
import flame from "../../resources/images/flame.gif";
import { FormSwitch } from "../forms/FormSwitch";
import { getIsMediumScreen, getIsSmallScreen, iOS } from "../../common/functions";

export interface NavigationProps {
  buttonClicked: (name: string) => void;
}

export function Mint(props: NavigationProps): React.ReactElement {
  const [ showForm, setShowForm ] = useState(false);
  const isSmallScreen = getIsSmallScreen();
  const isMediumScreen = getIsMediumScreen();
  const isIOS = iOS();
  
  return(
    <div className="background-wrapper">
      <img
        className="background-img"
        id="background-img"
        alt="background-img"
        src={ isSmallScreen ? background_portrait : background }
      />
      <div 
        className="stalactites-img"
        id="stalactites-img"
      />
      { !isMediumScreen && 
        <div className={ "navigation-links" }>
          <NavigationButton name="Story" buttonClicked={props.buttonClicked}/>
          <NavigationButton name="Roadmap" buttonClicked={props.buttonClicked} />
          <NavigationButton name="Team" buttonClicked={props.buttonClicked} />
          <NavigationButton name="Dwarfs" buttonClicked={props.buttonClicked} />
        </div>
      }
      <img 
        className={ `mint-door-img ${isIOS ? "ios" : ""}`}
        id="door-img"
        alt="door-img"
        src={door}
        onClick={ ():void => { console.log('Mint Door Clicked'); setShowForm(true); } }
      />
      <FormSwitch 
        showForm={showForm} 
        setShowForm={setShowForm}  
      />

      <div className={ `brazier-wrapper left ${isIOS ? "ios" : ""}` }>
        <img 
          className="flame-img"
          id="flame-img"
          alt="flame-img"
          src={flame}
        />
        <img 
          className="brazier-img"
          id="brazier-img"
          alt="brazier-img"
          src={brazier}
        />
      </div>
      <div className={ `brazier-wrapper right ${isIOS ? "ios" : ""}` }>
        <img 
          className="flame-img"
          id="flame-img"
          alt="flame-img"
          src={flame}
        />
        <img 
          className="brazier-img"
          id="brazier-img"
          alt="brazier-img"
          src={brazier}
        />
      </div>
    </div>
  )
}
