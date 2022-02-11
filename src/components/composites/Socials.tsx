import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faDiscord, faTwitter } from "@fortawesome/free-brands-svg-icons";
import { IconProp } from "@fortawesome/fontawesome-svg-core";
import { DISCORD_URL, TWITTER_URL } from "../../common/constants";

export function Socials(): React.ReactElement {
  return(
    <div className="social-media-links">
      <a 
        target="_blank"
        rel="noopener noreferrer"
        href={ TWITTER_URL }
      >
        <FontAwesomeIcon icon={faTwitter as IconProp} />
      </a>
      <a
        target="_blank"
        rel="noopener noreferrer"
        href={ DISCORD_URL }
      >
        <FontAwesomeIcon icon={faDiscord as IconProp} />
      </a>
    </div>
  )
}