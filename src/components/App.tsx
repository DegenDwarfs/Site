import React from "react";

import { GlobalHeader } from "./sections/GlobalHeader";
import { Mint } from "./sections/Mint";
import { DappContextProvider } from "../contexts/DappContext";
import Story from "./sections/Story";
import Roadmap from "./sections/Roadmap";
import Team from "./sections/Team";
import { Footer } from "./composites/Footer";
import Dwarfs from "./sections/Dwarfs";

export function App(): React.ReactElement {
  const storyRef = React.useRef<HTMLDivElement>(null);
  const roadmapRef = React.useRef<HTMLDivElement>(null);
  const teamRef = React.useRef<HTMLDivElement>(null);
  const dwarfs = React.useRef<HTMLDivElement>(null);

  const refMap = new Map([
    ["story", storyRef],
    ["roadmap", roadmapRef],
    ["team", teamRef],
    ["dwarfs", dwarfs]
  ])

  function buttonClicked(id: string): void {
    const ref = refMap.get(id.toLowerCase());
    if(ref?.current) {
      ref.current.scrollIntoView({behavior: "smooth", block: "start", inline: "nearest" })
    }
  }

  return(
    <DappContextProvider>
      <GlobalHeader buttonClicked={buttonClicked}/>
      <Mint buttonClicked={buttonClicked}/>
      <Story ref={refMap.get("story")}/>
      <Roadmap ref={refMap.get("roadmap")}/>
      <Team ref={refMap.get("team")}/>
      <Dwarfs ref={refMap.get("dwarfs")}/>
      <Footer />
    </DappContextProvider>
  )
}