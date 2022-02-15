import React from "react";
import story from "../../resources/images/story.png";
import story_portrait from "../../resources/images/story_portrait.png";
import { SectionHeader } from "../composites/SectionHeader";
import { getIsSmallScreen } from "../../common/functions";

const Story = (_props: unknown, ref: React.LegacyRef<HTMLDivElement> | undefined): React.ReactElement  => {

  return (
    <div ref={ref} className="story-wrapper">
    <SectionHeader name={"Story"}/>
    <img
      className="story-img"
      id="story-img"
      alt="story-img"
      src={ getIsSmallScreen() ? story_portrait : story }
    />
  </div>
  )
}

export default React.forwardRef<HTMLDivElement>(Story);