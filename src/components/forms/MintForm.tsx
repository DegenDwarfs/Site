import React from "react";
import { DappContext } from "../../contexts/DappContext";
import { 
  MINT_FORM_TITLE,
  MINT_QUANTITY_HELPER_MESSAGE,
  MINT_QUANTITY_MIN,
  CRYPTO_CURRENCY_SYMBOL,
  MINT_QUANTITY_MAX
} from "../../common/constants";
import { ModalWrapper } from "../wrappers/ModalWrapper";
import { iFormControls } from "../../common/types";
import scroll from "../../resources/images/blank_scroll.png";
import { CRYPTO_CURRENCY_TICKER } from "../../common/configs";

export function MintForm(props: iFormControls): React.ReactElement {
  const { 
    mintDiscount,
    mintPrice,
    mintQuantity,
    startTime,
    wlStartTime,
    whitelistMints,
    totalMinted,
    maxSupply,
    setMintQuantity,
    setMintSubmit
  } = React.useContext(DappContext);


  function getMintMax(): number {
    const today = new Date();

    if( wlStartTime !== undefined && wlStartTime < today){
      // wl open
      if (startTime !== undefined && startTime < today){
        // public also open
        return MINT_QUANTITY_MAX;
      } else {
        // should only be able to get here if WL mints remain
        return whitelistMints;
      }
    }
    // shouldn't be able to get here if Public mint not live, and WL mints don't remain
    // see DappContext logic in getTokenData
    return 0;
  }

  function onSubmit(isDiscountClaim: boolean, event: React.FormEvent): void {
    event.preventDefault();
    props.setShowForm(false);
    setMintSubmit(true, isDiscountClaim);
  }

  function onCancel(): void {
    props.setShowForm(false);
    setMintQuantity(0);
    setMintSubmit(false, false);
  }

  function renderDiscount(): React.ReactElement {
    if( mintDiscount > 0 ){
      return (
        <div className="discount row">
          <div className="claim-discount message"> You have a {mintDiscount*100}% discount: </div>
          <button
            className={"claim-discount"}
            onClick={(e): void => onSubmit(true, e) }
            disabled={ mintDiscount <= 0 }
            >
            Claim Discounted
          </button>
        </div>
      )
    }
    return <></>
  }

  return(
    <ModalWrapper displayModal={props.showForm}>
      <form 
        className="form"
        onSubmit= {(e): void => onSubmit(false, e)}
      >
        <img      
          className="scroll-img"
          id="scroll-img"
          alt="scroll-img"
          src={scroll}
        />
        <div className="title">
          {MINT_FORM_TITLE}
        </div>
        {renderDiscount()}
        <div className="row">
          <div className="multiple wrapper">
            <div className="multiple message">
              How many would you like to mint?
            </div>
            <div className="multiple input-wrapper">
              <div className="count-label"> {mintPrice} {CRYPTO_CURRENCY_TICKER} x </div>
              <input 
                className="count-input"
                type="number"
                min={MINT_QUANTITY_MIN}
                max={getMintMax()}
                step={1}
                title={MINT_QUANTITY_HELPER_MESSAGE}
                value={mintQuantity}
                onChange={ (e): void => { setMintQuantity(e.currentTarget.valueAsNumber) }}
                />
                <div className="count-label" > 
                  = {Math.round(mintQuantity * mintPrice *1000)/1000} {CRYPTO_CURRENCY_TICKER} 
                </div>
                <img 
                    className={"crypto-symbol"}
                    src= {CRYPTO_CURRENCY_SYMBOL}
                    alt={"crypto-symbol"}
                />
            </div>
          </div>
        </div>
        <div className="row">
          <div className="mint-count">
            {totalMinted} minted / {maxSupply} total supply
          </div>
        </div>
        <div className="row">
          <div className="buttons-wrapper">
            <button
              disabled={ mintQuantity === 0 }
              className={"submit"}
              type="submit"
              >
              Submit
            </button>
            <button
              className={"cancel"}
              type="button"
              onClick={ onCancel }
            >
              Cancel
            </button>
          </div>
        </div>
      </form>
    </ModalWrapper>
  )
}