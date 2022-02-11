import React from "react";
import story from "../../resources/images/story.png";
import { SectionHeader } from "../composites/SectionHeader";

export function Story(): React.ReactElement {

  return(
    <div className="story-wrapper">
      <SectionHeader name={"Story"}/>
      <img
        className="story-img"
        id="story-img"
        alt="story-img"
        src={story}
      />
    </div>
  )
  
}
