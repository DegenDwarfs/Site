import React from "react";
import token from "../../resources/logos/degen-dwarfs.png";

export function Loading(): React.ReactElement {
  return (
    <div key={1} className="loader-container">
      <img
        src={token}
        className="loader"
        role="status"
      />
      <div className="loader-text">Loading Page...</div>
    </div>
  );
}