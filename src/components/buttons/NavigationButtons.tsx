import React from "react";
import hanging_board from "../../resources/images/hanging_board.png";

export interface NavigationButtonProps {
  name: string;
  buttonClicked: (name: string) => void
}

export function NavigationButton(props: NavigationButtonProps): React.ReactElement {
  const classname = props.name.toLowerCase();
  return (
    <div
      className={`navigation-button-wrapper ${classname}`}
      onClick={ (): void => props.buttonClicked(props.name) }
    >
      <img
        className={ `hanging-board-img ${ classname }` }
        id="hanging-board-img"
        alt="hanging-board-img"
        src={hanging_board}
      />
      <div className="navigation-text">
        {props.name}
      </div>
    </div>
  )
}