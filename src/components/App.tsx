import React from "react";
import {
  BrowserRouter as Router,
  Route,
  Redirect,
  Switch
} from "react-router-dom";
import { GlobalHeader } from "./pages/GlobalHeader";
import { Team } from "./pages/Team";
import { Background } from "./pages/Mint";
import { DappContextProvider } from "../contexts/DappContext";
import { webpagePath } from "../common/configs";

export function App(): React.ReactElement {
  return(
    <Router basename={webpagePath}>
      <DappContextProvider>
        <Switch>
          <Route exact path={"/mint"}>
            <GlobalHeader />
            <Background />
          </Route>
          <Route exact path={"/team"}>
            <GlobalHeader />
            <Team />
          </Route>
          <Route exact path={"/"}>
            <Redirect to={"/mint"}/>
          </Route>
        </Switch>
      </DappContextProvider>
    </Router>
  )
}