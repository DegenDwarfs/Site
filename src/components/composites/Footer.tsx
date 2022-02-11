import React from "react";
import { GITBOOK_URL } from "../../common/constants";
import GITBOOK_LOGO from "../../resources/logos/gitbook.svg";

export function Footer(props: React.PropsWithChildren<unknown>): React.ReactElement {

return(
  <div className="footer" >
    <div className="company">
      Twisted Tech
    </div>
    <div className="documentation">
        <a
          target="_blank"
          rel="noopener noreferrer"
          href={ GITBOOK_URL }
        >
          <img 
            className="gitbook-logo-img"
            src={GITBOOK_LOGO} 
            alt="Gitbook Logo"
          />
        </a>
      </div>
      {props.children}
    </div>
  )
}