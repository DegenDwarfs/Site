import React from "react";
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
      "Degen treasury vote",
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
      "Dwarf Arena"
    ]
  },
]

const Roadmap = (_props: unknown, ref: React.LegacyRef<HTMLDivElement> | undefined): React.ReactElement  => (
  <div className="roadmap-wrapper" ref={ref}>
    <SectionHeader name={"Roadmap"}/>
    { phases.map( (phase, idx) => <RoadmapPhase key={idx} { ...phase }/> )}
    <div className="vertical-div"/>
    <div className="horizontal-div1"/> 
    <div className="horizontal-div2"/> 
    <div className="horizontal-div3"/> 
    <div className="horizontal-div4"/> 
  </div>
)

export default React.forwardRef<HTMLDivElement>(Roadmap);