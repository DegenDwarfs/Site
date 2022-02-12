import React from "react";
import flair from "../../resources/images/roadmap_flair.png";

export interface SectionHeaderProps {
  name: string;
}

export function SectionHeader(props: SectionHeaderProps): React.ReactElement {
  return ( 
    <div className="header-wrapper">
      <img
          className="flair-img left"
          id="flair-img"
          alt="flair-img"
          src={flair}
        />
      <div className="header-text">
        {props.name}
      </div>
      <img
          className="flair-img right"
          id="flair-img"
          alt="flair-img"
          src={flair}
      />
    </div>
  )
}