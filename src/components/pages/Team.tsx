import React from "react";
import { iMate, Teammate } from "../composites/Teammate";

import Atarev from "../../resources/images/Team/Atarev.png";
import Stinky from "../../resources/images/Team/Stinky.png";
import DreadPirateDB from "../../resources/images/Team/Dread_Pirate_Drool_Beard.png";
import { Socials } from "../composites/Socials";
import { Footer } from "../composites/Footer";

const atarev: iMate = { 
  image: Atarev, 
  title: "Atarev", 
  twitter: "atarevcrypto",
  description: "IT Department, \nMusic, \n& Content Creator"
};

const stinky: iMate = { 
  image: Stinky, 
  title: "Stinky",
  twitter: "nomamesgwei",
  description: "Solidity Dev, \nVideo Editor, \n& Marketing"
};

const dreadPirateDB: iMate = { 
  image: DreadPirateDB, 
  title: <div className="title-wrapper"><div className="title-super">The Dread Pirate</div><div>Drool Beard</div></div>, 
  // title: "Dread Pirate Drool Beard", 
  twitter: "DreadPirateDB",
  description: "React Dev \n& Content Creator"
};

export class Team extends React.Component {
  
  render(): React.ReactElement {
    return(
      <div className="team-page">
        <div className="members">
          <div className="main">
            <Teammate mate={atarev} />
            <Teammate mate={stinky} />
            <Teammate mate={dreadPirateDB} />
          </div>
        </div>
        <Footer>
          <Socials />
        </Footer>
      </div>
    )
  }
}