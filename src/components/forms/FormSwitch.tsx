import React, {useContext} from "react";
import { Messages } from "../../common/constants";
import { iFormControls } from "../../common/types";
import { DappContext } from "../../contexts/DappContext";
import { MintForm } from "./MintForm";
import { WarningMessage } from "./WarningMessage";

export function FormSwitch(props: iFormControls): React.ReactElement {
  const { messageStatus } = useContext(DappContext);
  console.log('messageStatus:=', messageStatus)
  switch(messageStatus){
    case Messages.MintNotLive:
    case Messages.ContractError:
    case Messages.WalletDisconnected: {
      return <WarningMessage {...props} />
    }
    default: {
      return <MintForm {...props} />
    }

  }
}