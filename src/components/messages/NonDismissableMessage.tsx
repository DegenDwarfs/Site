import React from "react";

export function NonDismissableMessage(message:{message: string}): React.ReactElement {

  return (
    <div className="message-wrapper" role="alert">
      <div className="message-text" role="alert">
        {message.message}
      </div>
    </div>
  );
}
