import React, { useEffect } from "react";
import { DappContext } from "../../contexts/DappContext";
import {
  MINT_IN_PROGRESS,
  MINT_BUTTON_NOT_LIVE_MESSAGE,
  MINT_BUTTON_PROCEED_MESSAGE,
  MINT_BUTTON_NO_WALLET_MESSAGE
} from "../../common/constants";

// TODO: REMOVE - UNUSED
export function MintButton(): React.ReactElement {
  const {
    disableMintButton,
    isMintLive,
    userAddress,
    setDisplayMintForm,
    setWarningMessage,
    warningMessage
  } = React.useContext(DappContext);

  const mintButtonTitle = React.useRef<string>();
  const mintButtonWarning = React.useRef<string | undefined>(undefined);

  function mintClicked(): void {
    setDisplayMintForm(true)
  }

  function divClicked(): void {
    if(warningMessage !== MINT_IN_PROGRESS ) {
      setWarningMessage(mintButtonWarning.current);
    }
  }

  useEffect( () => {
    if(!userAddress) {
      mintButtonTitle.current = MINT_BUTTON_NO_WALLET_MESSAGE;
      mintButtonWarning.current = MINT_BUTTON_NO_WALLET_MESSAGE;
      return;
    }

    if(!isMintLive) {
      mintButtonTitle.current = MINT_BUTTON_NOT_LIVE_MESSAGE;
      mintButtonWarning.current = MINT_BUTTON_NOT_LIVE_MESSAGE;
      return;
    }

    mintButtonTitle.current = MINT_BUTTON_PROCEED_MESSAGE;
    mintButtonWarning.current = undefined;
    
  }, [ [], isMintLive, userAddress] );

  return (
    <div className="mint-button-wrapper"   
      title={ mintButtonTitle.current } 
      onClick={ disableMintButton ? divClicked : (): void => {/*noOp*/} }
    >
      <button
        disabled={ disableMintButton }
        className={ "mint-button" }
        type="button"
        onClick={ mintClicked }
      />
    </div>
  );
}
