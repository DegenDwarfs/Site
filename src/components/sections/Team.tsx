import React from "react";
import { iMate, Teammate } from "../composites/Teammate";
import { SectionHeader } from "../composites/SectionHeader";

import stinky from "../../resources/images/Team/SuperStinky.gif";
import dreadPirateDb from "../../resources/images/Team/DreadPirateDroolBeard.png";
import felix from "../../resources/images/Team/0xFelix.png";
import arti from "../../resources/images/Team/Arti.png";
import bdb from "../../resources/images/Team/BDB.png";
import biddls from "../../resources/images/Team/Biddls.png";
import birds from "../../resources/images/Team/Birds.png";
import koala from "../../resources/images/Team/Koala.png";
import senzor from "../../resources/images/Team/Senzor.png";
import uns3r from "../../resources/images/Team/Uns3r.png";

const teammates: iMate[] = [
  {
    image: felix, 
    title: "0xFelix",
  }, { 
    image: arti, 
    title: "Maka Akari",
  }, { 
    image: bdb, 
    title: "BigDickBandit",
  }, { 
    image: biddls, 
    title: "Biddls",
  }, { 
    image: birds, 
    title: "0xBirds",
  }, { 
    image: koala, 
    title: "Ov3rkoalified",
  }, { 
    image: senzor, 
    title: "Senzor",
  }, { 
    image: stinky, 
    title: "Stinky",
  }, { 
    image: uns3r, 
    title: "Uns3r",
  }, { 
    image: dreadPirateDb, 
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