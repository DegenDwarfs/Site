import React from "react";
import { iMate, Teammate } from "../composites/Teammate";

import iStinky from "../../resources/images/Team/Stinky.gif";
import iDreadPirateDB from "../../resources/images/Team/DreadPirateDroolBeard.png";
import iFelix from "../../resources/images/Team/0xFelix.png";
import iArti from "../../resources/images/Team/Arti.png";
import iBDB from "../../resources/images/Team/BDB.png";
import iBiddls from "../../resources/images/Team/Biddls.png";
import iBirds from "../../resources/images/Team/Birds.png";
import iKoala from "../../resources/images/Team/Koala.png";
import iSenzor from "../../resources/images/Team/Senzor.png";
import iUns3r from "../../resources/images/Team/Uns3r.png";
import { SectionHeader } from "../composites/SectionHeader";

const teammates: iMate[] = [
  {
    image: iFelix, 
    title: "0xFelix",
  }, { 
    image: iArti, 
    title: "Maka Akari",
  }, { 
    image: iBDB, 
    title: "BigDickBandit",
  }, { 
    image: iBiddls, 
    title: "Biddls",
  }, { 
    image: iBirds, 
    title: "0xBirds",
  }, { 
    image: iKoala, 
    title: "Ov3rkoalified",
  }, { 
    image: iSenzor, 
    title: "Senzor",
  }, { 
    image: iStinky, 
    title: "Stinky",
  }, { 
    image: iUns3r, 
    title: "Uns3r",
  }, { 
    image: iDreadPirateDB, 
    title: "Dread Pirate Drool Beard", 
  }
];

const Team = (_props: unknown, ref: React.LegacyRef<HTMLDivElement> | undefined): React.ReactElement  => (
  <div className="team-wrapper" ref={ref}>
    <SectionHeader name={"The Team"}/>
    <div className="members">
      <div className="main">
        { teammates.map( (mate, idx) => <Teammate key={idx} mate={mate} /> )}
      </div>
    </div>
  </div>
)

export default React.forwardRef<HTMLDivElement>(Team);