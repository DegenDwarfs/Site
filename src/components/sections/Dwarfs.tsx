import React from "react";
import { SectionHeader } from "../composites/SectionHeader";
import SimpleImageSlider from "react-simple-image-slider";

import metamask from "../../resources/dwarfs/Metamask.png";
import ronin from "../../resources/dwarfs/Ronin.png";
import titan from "../../resources/dwarfs/Titan.png";
import luna from "../../resources/dwarfs/Luna.png";

const images = [
  { url: metamask },
  { url: ronin },
  { url: titan },
  { url: luna },
]

function Dwarfs(_props: unknown, ref: React.LegacyRef<HTMLDivElement> | undefined): React.ReactElement {

  return(
    <div className="dwarfs-wrapper" ref={ref}>
      <SectionHeader name={"Dwarfs"}/>
      <div className="dwarf-image">
        <SimpleImageSlider
          width={500}
          height={500}
          showBullets={false}
          images={images}
          slideDuration={2.5}
          loop
          showNavs
          autoPlay
        />
      </div>
    </div>
  )
}

export default React.forwardRef<HTMLDivElement>(Dwarfs);
