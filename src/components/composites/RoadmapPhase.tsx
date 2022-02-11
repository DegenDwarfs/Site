import React from "react";
import board from "../../resources/images/board.png";

export interface PhaseProps {
  phase: number;
  tasks: string[];
}

export function RoadmapPhase(props: PhaseProps): React.ReactElement {
  const className = `phase-${props.phase}`;
  return(
    <div className={`roadmap-phase-wrapper ${className}`}>
      <div className="phase-header"> 
        Phase {props.phase}
      </div>
      <div className="phase-container">
        <img
          className={`phase-board-img phase-${className}`}
          id="phase-1-board-img"
          alt="board-img"
          src={board}
        />
        <div className="phase-body">
          { props.tasks.map( (task, idx) => {
            return (
              <li key={idx} className="phase-item">{task}</li>
            )
          })}
        </div>
      </div>
    </div>
  )
}