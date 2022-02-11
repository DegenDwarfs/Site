import React from "react";
import { Footer } from "../composites/Footer";
import { MintForm } from "../forms/MintForm";
import background from "../../resources/images/cave_landscape.png";
import stalactites from "../../resources/images/stalactites.png";
import hanging_board from "../../resources/images/hanging_board.png";
import door from "../../resources/images/door.png";

export function Mint(): React.ReactElement {

  return(
    <div className="background-wrapper">
      <img
        className="background-img"
        id="background-img"
        alt="background-img"
        src={background}
      />
      <div 
        className="stalactites-img"
        id="stalactites-img"
      />
      {/* <img
        className="stalactites-img"
        id="stalactites-img"
        alt="stalactites-img"
        src={stalactites}
      /> */}
      <img
        className="hanging-board-img story"
        id="hanging-board-img"
        alt="hanging-board-img"
        src={hanging_board}
      />
      <img
        className="hanging-board-img roadmap"
        id="hanging-board-img"
        alt="hanging-board-img"
        src={hanging_board}
      />
      <img
        className="hanging-board-img team"
        id="hanging-board-img"
        alt="hanging-board-img"
        src={hanging_board}
      />
      <img
        className="hanging-board-img dwarfs"
        id="hanging-board-img"
        alt="hanging-board-img"
        src={hanging_board}
      />
      <img 
        className="mint-door-img"
        id="door-img"
        alt="door-img"
        src={door}
      />
      {/* <MintForm/> */}
      {/* <Footer >
        <div className="empty-footer-div"></div>
      </Footer> */}
    </div>
  )
}
