import React from "react";
import { PhaseProps, RoadmapPhase } from "../composites/RoadmapPhase";
import { SectionHeader } from "../composites/SectionHeader";

const phases: PhaseProps[] = [ 
  {
    phase: 1,
    tasks: [
      "Guild Creation",
      "Shortlist and Public Mint",
      "Community Art Collection",
      "Shitcoin Degeneracy"
    ]
  },
  {
    phase: 2,
    tasks: [
      "Dwarf only channels",
      "Treasury proposal",
      "Education Sessions",
    ]
  },
  {
    phase: 3,
    tasks: [
      "Dwarf Upgrades",
      "Future DeFi or NFT Product",
    ]
  }
]

const Roadmap = (_props: unknown, ref: React.LegacyRef<HTMLDivElement> | undefined): React.ReactElement  => (
  <div className="roadmap-wrapper" ref={ref}>
    <SectionHeader name={"Roadmap"}/>
    { phases.map( (phase, idx) => <RoadmapPhase key={idx} { ...phase }/> )}
    <div className="vertical-div"/>
    <div className="horizontal-div1"/> 
    <div className="horizontal-div2"/> 
    <div className="horizontal-div3"/> 
  </div>
)

export default React.forwardRef<HTMLDivElement>(Roadmap);
