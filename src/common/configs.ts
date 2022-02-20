// note: if trying to urls against other locally hosted urls, drop the "s" of https
// when you get that error that makes no sense.
export const urlBase = new URL("https://www.degendwarfs.io/");

// export const webpagePath = "/";

// export const urlWebpage = new URL(`${webpagePath}/`, urlBase);

import contractAddress from "../contracts/contract-address.json";
export const CONTRACT_ADDRESS = contractAddress.IDegenDwarfs;

export const CRYPTO_CURRENCY_NAME = "Ethereum";
export const CRYPTO_CURRENCY_TICKER = "ETH";
