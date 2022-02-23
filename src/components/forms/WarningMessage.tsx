import React from "react";
import { DappContext } from "../../contexts/DappContext";
import { ModalWrapper } from "../wrappers/ModalWrapper";
import scroll from "../../resources/images/blank_scroll.png";
import { iFormControls } from "../../common/types";

export function WarningMessage(props: iFormControls): React.ReactElement {
  const { warningMessage, dismissMessage } = React.useContext(DappContext);

  function onOk(): void {
    dismissMessage();
    props.setShowForm(false);
  }

  return(
    <ModalWrapper 
      displayModal={props.showForm}
    >
      <form className="warning-form">
        <img      
          className="scroll-img"
          id="scroll-img"
          alt="scroll-img"
          src={scroll}
        />
        <div className="title">
          Beware:
        </div>
        <div className="row">
          <div className="warning-message">
            {warningMessage}
          </div>
        </div>
        <div className="buttons-wrapper">
          <button
            className={"ok"}
            onClick={ onOk }
            >
            Ok
          </button>
        </div>
      </form>
    </ModalWrapper>
  )
}