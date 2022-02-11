import React from "react";
import flair from "../../resources/images/roadmap_flair.png";
import { PhaseProps, RoadmapPhase } from "../composites/RoadmapPhase";
import { SectionHeader } from "../composites/SectionHeader";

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
      <SectionHeader name={"Roadmap"}/>
      { phases.map( (phase, idx) => <RoadmapPhase key={idx} { ...phase }/> )}
    </div>
  )
  
}
