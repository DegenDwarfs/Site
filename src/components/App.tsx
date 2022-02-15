import React from "react";

import { GlobalHeader } from "./sections/GlobalHeader";
import { Mint } from "./sections/Mint";
import { DappContextProvider } from "../contexts/DappContext";
import Story from "./sections/Story";
import Roadmap from "./sections/Roadmap";
import Team from "./sections/Team";

export function App(): React.ReactElement {
  const storyRef = React.useRef<HTMLDivElement>(null);
  const roadmapRef = React.useRef<HTMLDivElement>(null);
  const teamRef = React.useRef<HTMLDivElement>(null);

  const refMap = new Map([
    ["story", storyRef],
    ["roadmap", roadmapRef],
    ["team", teamRef]
  ])

  function buttonClicked(id: string): void {
    console.log("app level -button clicked:", id)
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
    </DappContextProvider>
  )
}