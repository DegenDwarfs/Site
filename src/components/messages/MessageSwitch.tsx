import React, {useContext} from "react";
import { DappContext } from "../../contexts/DappContext";
import { DismissableMessage } from "./DismissableMessage";
import { NoWalletDetected } from "./NoWalletMessage";
import { WalletConnected } from "./ConnectedMessage";
import { Messages, MINT_IN_PROGRESS, MINT_SUCCESS_MESSAGE } from "../../common/constants";
import { NonDismissableMessage } from "./NonDismissableMessage";

export function MessageSwitch(): React.ReactElement {
  const { errorMessage, messageStatus } = useContext(DappContext);

  switch( messageStatus ){
    case Messages.WalletMissing: {
      return <NoWalletDetected />
    } 
    case Messages.ContractError:
    case Messages.NetworkError: {
      return <NonDismissableMessage message={errorMessage as string}/>
    }
    case Messages.TransactionError: {
      return <DismissableMessage message={errorMessage as string} />
    }
    case Messages.TransactionPending: {
      return <DismissableMessage message={MINT_IN_PROGRESS} />
    }
    case Messages.WalletDisconnected: {
      return (
        <div className="message-wrapper" role="alert">
          <div className="message-text"> Please connect wallet. </div>
        </div>
      )
    }
    case Messages.TransactionSuccess: {
      return <DismissableMessage message={MINT_SUCCESS_MESSAGE} />
    }
    case Messages.MintNotLive: {
      return <div className="mint-not-live-wrapper"> Mint not yet live</div>
    }
    case Messages.MintSoldOut: {
      return <div className="mint-not-live-wrapper"> Mint sold out</div>
    }
    case Messages.MintLive:
    case Messages.NotWhiteListed:
    case Messages.WalletConnected: {
      return <WalletConnected />
    }
    default: {
      return (
        <div className="message-wrapper" role="alert">
          <div className="message-text no-messages"></div>
        </div>
      )
    }
  }
}
