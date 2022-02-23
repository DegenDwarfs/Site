import React, {useContext} from "react";
import { Messages } from "../../common/constants";
import { iFormControls } from "../../common/types";
import { DappContext } from "../../contexts/DappContext";
import { MintForm } from "./MintForm";
import { WarningMessage } from "./WarningMessage";

export function FormSwitch(props: iFormControls): React.ReactElement {
  const { messageStatus } = useContext(DappContext);

  switch(messageStatus){
    case Messages.MintLive: {
      return <MintForm {...props} />
    }
    case Messages.MintNotLive:
    case Messages.ContractError:
    case Messages.NotWhiteListed:
    case Messages.MintSoldOut:
    case Messages.WalletDisconnected:
    default: {
      return <WarningMessage {...props} />
    }
  }
}