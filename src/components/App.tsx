import React from "react";
// import {
//   BrowserRouter as Router,
//   Route,
//   Redirect,
//   Switch
// } from "react-router-dom";
import { GlobalHeader } from "./sections/GlobalHeader";
import { Team } from "./sections/Team";
import { Mint } from "./sections/Mint";
import { DappContextProvider } from "../contexts/DappContext";
import { Story } from "./sections/Story";
import { Roadmap } from "./sections/Roadmap";

export function App(): React.ReactElement {
  return(
    // <Router >
      <DappContextProvider>
        {/* <Switch> */}
          {/* <Route exact path={"/mint"}> */}
            <GlobalHeader />
            <Mint />
            <Story />
            <Roadmap />
            <Team />
          {/* </Route> */}
          {/* <Route exact path={"/team"}>
            <GlobalHeader />
            <Team />
          </Route>
          <Route exact path={"/"}>
            <Redirect to={"/mint"}/>
          </Route>
        </Switch> */}
      </DappContextProvider>
    // </Router>
  )
}