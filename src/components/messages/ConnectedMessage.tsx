import React from "react";
import { CRYPTO_CURRENCY_SYMBOL } from "../../common/constants";
import { DappContext } from "../../contexts/DappContext";

export function WalletConnected(): React.ReactElement {
  const { userAddress, userBalance } = React.useContext(DappContext);
  const truncatedAddress = `${userAddress?.substring(0,3)}...${userAddress?.substring(userAddress.length-3)}`;
  
  const roundedBalance = Math.round(userBalance *100)/100;
  const tokenSymbol = CRYPTO_CURRENCY_SYMBOL;

  return (
    <div className="message-wrapper">
      <div className="message-text"> 
        {`${truncatedAddress} | ${roundedBalance}`}
      </div>
      <img 
        className={"crypto-symbol"}
        src= {tokenSymbol}
        alt={"crypto-symbol"}
      />
    </div>
  );
}
