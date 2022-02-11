import React from "react";
import { MARKETPLACE_LOGO, MARKETPLACE_URL } from "../../common/constants";

export function MarketplaceLinks(): React.ReactElement {
  return (
    <div className="marketplace-wrapper">
      <div className="marketplace-label"> 
        Marketplace:
      </div>
      <div className="marketplace-links-wrapper">
        <a 
          className="marketplace-logo-anchor"
          rel="noopener noreferrer"
          target="_blank"
          href={ MARKETPLACE_URL }
        >
          <img 
            className="marketplace-logo-img"
            src={MARKETPLACE_LOGO} 
            alt="Marketplace Logo"
          />
        </a>
      </div>
    </div>
  )
}