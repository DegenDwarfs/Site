import React from "react";
import story from "../../resources/images/story.png";

export function Story(): React.ReactElement {

  return(
    <div className="story-wrapper">
      <img
        className="story-img"
        id="story-img"
        alt="story-img"
        src={story}
      />
    </div>
  )
  
}
