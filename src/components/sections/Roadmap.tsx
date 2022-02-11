import React from "react";
import board from "../../resources/images/board.png";

export function Roadmap(): React.ReactElement {

  return(
    <div className="roadmap-wrapper">
      <div className="roadmap-header">
        Roadmap
      </div>
      <div className="roadmap-phase-wrapper phase-1">
        <div className="phase-header"> 
          Phase 1
        </div>
        <img
          className="phase-1 board-img"
          id="phase-1-board-img"
          alt="board-img"
          src={board}
        />
        <div className="phase-body">
          <div className="phase-item"> This thing</div>
          <div className="phase-item"> That thing</div>
          <div className="phase-item"> The next thing</div>
        </div>
      </div>
    </div>
  )
  
}
