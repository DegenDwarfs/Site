// import headerIcon from "../resources/images/logos/degen-dwarfs.png";
import headerIcon from "../resources/logos/degen-dwarfs.png";

import { CONTRACT_ADDRESS } from "./configs";

export const ETHERSCAN_URL  = `https://etherscan.io/address/${CONTRACT_ADDRESS}`;
export const GITBOOK_URL  = "https://degendwarfs.gitbook.io/degen-dwarfs/";
export const TWITTER_URL = "https://twitter.com/DegenDwarfs";
export const DISCORD_URL = "https://discord.gg/zGbXehFWAZ";
export const OPENSEA_URL = "https://opensea.io/collection/degendwarfs";
export const LOOKSRARE_URL = "https://looksrare.org/collections/0x9091C144218D3Ab99C716833404B74A87aea4c74?queryID=981514fb7c13ab893c9b253e5241ff17&queryIndex=prod_tokens";

import MARKETPLACE_LOGO from "../resources/logos/gitbook.svg";
export const MARKETPLACE_URL = "https://nftkey.app/ftm";

import CRYPTO_CURRENCY_SYMBOL from "../resources/logos/eth-logo.svg";

export const MINT_FORM_TITLE = "Delve with the Dwarfs!";

export const MINT_QUANTITY_MIN = 1;
export const MINT_QUANTITY_MAX = 10;

const MINT_START_NICKNAME = "Mint";
const MINT_END_NICKNAME = "Mint";

export function getMintCountDownMessage(isMintLive: boolean, startTime: Date | undefined, endTime: Date | undefined): string {
  if(startTime !== undefined && !isMintLive && startTime > new Date() ) {
    // mint not live, start later than now
    return `${MINT_START_NICKNAME} starts in`;
  } else if (endTime !== undefined && !isMintLive && endTime < new Date() ) {
    // mint not live, end earlier than now
    return "Minting is over";
  } else {
    return `${MINT_END_NICKNAME} happens in:`; 
  }
}

export { 
  CRYPTO_CURRENCY_SYMBOL,
  headerIcon,
  MARKETPLACE_LOGO,
};

/* --------- PERMANENT CONSTANTS  --------- */
export const SMALL_SCREEN_VARIABLE_NAME = '--small-screen';
export const MEDIUM_SCREEN_VARIABLE_NAME = '--medium-screen';
export const ERROR_CODE_TX_REJECTED_BY_USER = 4001;

export const MINT_IN_PROGRESS = "Mint In Progress";

export const MINT_BUTTON_NOT_LIVE_MESSAGE = "Mint not live";
export const MINT_BUTTON_SOLD_OUT_MESSAGE = "The mint has sold out!";
export const MINT_BUTTON_PROCEED_MESSAGE = "Click to mint";
export const MINT_BUTTON_NO_WALLET_MESSAGE = "Oy! Connect yer wallet to mint...";
export const MINT_BUTTON_NOT_WHITELISTED_MESSAGE = "You are not on the shortlist!";
export const WALLET_DISCONNECTED_MESSAGE = "Wallet not connected";

export const MINT_FAILED_MESSAGE = "Mint attempt failed";
export const MINT_SUCCESS_MESSAGE = "Mint Completed Successfully";

export const METAMASK_MISSING_MESSAGE = "You gotta install Metamask first ";
export const WRONG_NETWORK_MESSAGE = `Connect Metamask to:\n ${process.env.REACT_APP_NETWORK_NAME}`

export const MINT_QUANTITY_HELPER_MESSAGE = `Enter a number between ${MINT_QUANTITY_MIN}-${MINT_QUANTITY_MAX}`;

export const COUNTDOWN_COMPLETE_MESSAGE = "Times up!";

export enum Messages {
  WalletMissing = "WalletMissing",
  WalletDisconnected = "WalletDisconnected",
  WalletConnected = "WalletConnected",
  NetworkError = "NetworkError",
  ContractError = "ContractError",
  TransactionError = "TransactionError",
  TransactionSuccess = "TransactionSuccess",
  TransactionPending = "TransactionPending",
  MintLive = "MintLive",
  MintNotLive = "MintNotLive",
  NotWhiteListed = "NotWhiteListed",
  MintSoldOut = "MintSoldOut",
}
