import React from "react";
import { getIsMediumScreen } from "../../common/functions";
import { Socials } from "../composites/Socials";

export function Footer(): React.ReactElement {
  const isMediumScreen = getIsMediumScreen();
  if(isMediumScreen) {
    return (
      <div className="footer">
        <Socials />
      </div>
    )
  } else {
    return <></>
  }
}