import React from "react";
import flair from "../../resources/images/roadmap_flair.png";
import { PhaseProps, RoadmapPhase } from "../composites/RoadmapPhase";

const phases: PhaseProps[] = [ 
  {
    phase: 1,
    tasks: [
      "Guild Creation",
      "Shortlist and Public Mint",
      "Admire the art",
      "Shitcoin Degeneracy"
    ]
  },
  {
    phase: 2,
    tasks: [
      "Shitcoin chat becomes Dwarf only",
      "Degfen treasury vote",
      "Partnership Development",
    ]
  },
  {
    phase: 3,
    tasks: [
      "Tokenomics and NFT utility development",
      "Dwarf Upgrades",
    ]
  },
  {
    phase: 4,
    tasks: [
      "Token Launch (Degen Dollar)",
    ]
  },
]

export function Roadmap(): React.ReactElement {
  return(
    <div className="roadmap-wrapper">
      <div className="header-wrapper">
        <img
            className="flair-img left"
            id="flair-img"
            alt="flair-img"
            src={flair}
          />
        <div className="roadmap-header">
          Roadmap
        </div>
        <img
            className="flair-img right"
            id="flair-img"
            alt="flair-img"
            src={flair}
        />
      </div>
      { phases.map( (phase, idx) => <RoadmapPhase key={idx} { ...phase }/> )}
    </div>
  )
  
}
