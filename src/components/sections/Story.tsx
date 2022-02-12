import React from "react";
import story from "../../resources/images/story.png";
import { SectionHeader } from "../composites/SectionHeader";

const Story = (_props: unknown, ref: React.LegacyRef<HTMLDivElement> | undefined): React.ReactElement  => (
  <div ref={ref} className="story-wrapper">
    <SectionHeader name={"Story"}/>
    <img
      className="story-img"
      id="story-img"
      alt="story-img"
      src={story}
    />
  </div>
)

export default React.forwardRef<HTMLDivElement>(Story);