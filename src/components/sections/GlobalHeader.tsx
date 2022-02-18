import React from "react";
import { headerIcon } from "../../common/constants";
import { getIsMediumScreen } from "../../common/functions";
import { ConnectWallet } from "../buttons/ConnectWallet";
import { Socials } from "../composites/Socials";
import { MessageSwitch } from "../messages/MessageSwitch";
import Menu from "../navigation/Menu";
import { NavigationProps } from "./Mint";

export function GlobalHeader(props: NavigationProps): React.ReactElement {
  const isMediumScreen = getIsMediumScreen();

  if(isMediumScreen) {
    return (
      <div className="global-header">
        <div className="header left"> 
          <Menu buttonClicked={props.buttonClicked}/>
        </div>
        <div className="header right">     
          <div className="dapp-information">
            <MessageSwitch />
          </div>
        </div>
      </div>
    )
  } else {
    return (
      <div className="global-header">
        <div className="header left"> 
          <Socials />
        </div>
        <div className="header center">
          <div className="header-thumbnail">
            <img 
              className={"header-thumbnail-gif"}
              src={headerIcon}
              alt={"Header Icon"} 
            />
          </div>
        </div>
        <div className="header right">     
          <div className="dapp-information">
            <MessageSwitch />
          </div>
          <div className="wallet-button-wrapper">
            <ConnectWallet />
          </div>
        </div>
      </div>
    )
  }
}