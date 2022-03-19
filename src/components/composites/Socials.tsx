import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faDiscord, faTwitter } from "@fortawesome/free-brands-svg-icons";
import { IconProp } from "@fortawesome/fontawesome-svg-core";
import { DISCORD_URL, GITBOOK_URL, OPENSEA_URL, TWITTER_URL  } from "../../common/constants";

import NFTCalendar from "../../resources/logos/nftcalendar-logo.svg";
import GITBOOK_LOGO from "../../resources/logos/gitbook.svg";
import OPENSEA_LOGO from "../../resources/logos/opensea-logo.svg";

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
      <a
        target="_blank"
        rel="noopener noreferrer"
        href={ OPENSEA_URL }
        >
        <img 
          className="opensea-logo-img"
          src={OPENSEA_LOGO} 
          alt="Opensea Logo"
        />
      </a>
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
      <a
        target="_blank"
        rel="noopener noreferrer"
        href={ "https://nftcalendar.io/" }
        >
        <img 
          className="nft-calendar-logo-img"
          src={NFTCalendar} 
          alt="NFT Calendar Logo"
        />
      </a>
    </div>
  )
}