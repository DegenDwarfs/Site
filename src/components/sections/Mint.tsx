import React from "react";
import { Footer } from "../composites/Footer";
import { MintForm } from "../forms/MintForm";
import background from "../../resources/images/cave_landscape.png";

export function Mint(): React.ReactElement {

  return(
    <div className="background-wrapper">
      <img
        className="background-img"
        id="background-img"
        alt="background-img"
        src={background}
      />
      {/* <MintForm/> */}
      {/* <Footer >
        <div className="empty-footer-div"></div>
      </Footer> */}
    </div>
  )
}
