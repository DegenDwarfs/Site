/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/explicit-module-boundary-types */
import React, { Component } from "react";
import { ethers } from "ethers";
import Web3 from "web3";

import {
  MINT_FAILED_MESSAGE,
  MINT_SUCCESS_MESSAGE,
  MINT_IN_PROGRESS,
  ERROR_CODE_TX_REJECTED_BY_USER,
  MINT_BUTTON_SOLD_OUT_MESSAGE,
  Messages,
} from "../common/constants";

import TokenArtifact from "../contracts/IDegenDwarfs.json";

import {
  CONTRACT_ADDRESS
} from "../common/configs";

const noOp = (): void => {/*noOp*/};

const dappStateInitial = {
  userAddress: undefined, // The user's address and balance
  userBalance: 0,

  txBeingSent: undefined, // The ID of transactions being sent
  errorMessage: undefined,
  messageStatus: Messages.MintNotLive, // was WalletDisconnected

  startTime: undefined,
  endTime: undefined,

  maxSupply: 0,
  totalMinted: 0,
  reservedMints: 0,

  mintPrice: 0,
  mintDiscount: 0,
  isMintLive: false,

  displayMintForm: false,
  mintSubmit: false,
  mintQuantity: 0,

  disableMintButton: true,
  warningMessage: "Mint Not Live", // Was "Connect Wallet"

  connectWallet: noOp,
  disconnectWallet: noOp,
  dismissMessage: noOp,
  setDisplayMintForm: noOp,
  setMintSubmit: noOp,
  setMintQuantity: noOp,
  setDisableMintButton: noOp,
  setWarningMessage: noOp,
};

interface iDappState {
  userAddress: string | undefined, // The user's address
  userBalance: number;

  txBeingSent: string | undefined, // The ID of transactions being sent  errorMessage: string | undefined,
  errorMessage: string | undefined,
  messageStatus: Messages | undefined,

  startTime: Date | undefined,
  endTime: Date | undefined,

  maxSupply: number,
  totalMinted: number,
  reservedMints: number,

  mintPrice: number,
  mintDiscount: number,
  isMintLive: boolean,

  displayMintForm: boolean,
  mintSubmit: boolean,
  mintQuantity: number,

  disableMintButton: boolean,
  warningMessage: string | undefined,

  connectWallet: () => void,
  disconnectWallet: () => void,
  dismissMessage: () => void,
  setDisplayMintForm: (isOpen: boolean) => void,
  setMintSubmit: (submitted: boolean, claimDiscount: boolean) => void,
  setMintQuantity: (mintQuantity: number) => void,
  setDisableMintButton: (disableMintButton: boolean) => void,
  setWarningMessage: (warningMessage: string | undefined) => void,
}

export const DappContext = React.createContext<iDappState>(dappStateInitial);

export class DappContextProvider extends Component<unknown, iDappState> {

  private _contract!: ethers.Contract; 
  private _provider!: ethers.providers.Web3Provider;
  private _pollDataInterval: NodeJS.Timer | undefined;
  private web3: Web3 = new Web3();

  constructor(props: unknown) {
    super(props);

    this.state = { ...dappStateInitial };
  }

  render(): React.ReactElement {
    return (
      <DappContext.Provider value = { { 
        ...this.state , 
        connectWallet: this.connectWallet,
        dismissMessage: this.dismissMessage,
        disconnectWallet: this.disconnectWallet,
        setDisplayMintForm: this.setDisplayMintForm,
        setMintSubmit: this.setMintSubmit,
        setMintQuantity: this.setMintQuantity,
        setDisableMintButton: this.setDisableMintButton,
        setWarningMessage: this.setWarningMessage,
        } } 
      >
        {this.props.children}
      </DappContext.Provider>
    )
  }

  componentDidMount(): void {
    const ethers = window.ethereum;
    const ethereumDefined =  ethers !== undefined;

    const messageStatus = ethereumDefined
      ? Messages.MintNotLive //Messages.WalletDisconnected 
      : Messages.WalletMissing;
    
    if(ethereumDefined){
      this.setState({ 
        messageStatus,
        disableMintButton: !ethereumDefined
      }
        , () => {
          this._checkNetwork();
        } 
      );
  
      ethers.on("chainChanged", () => {
        this._stopPollingData();
        // window.location.reload(); // per metamask docs... not sure it's prudent tho?
        this._resetState();
        setTimeout( () => this._checkNetwork(), 500);
      });
    }
  }

  componentWillUnmount(): void {
    this._stopPollingData();
  }

  _resetState(): void {
    this.setState({ ...dappStateInitial });
  }

  _initialize(userAddress: string | undefined): void {
    this.setState({
      userAddress,
      disableMintButton: userAddress === undefined ? true : false,
    }, async () => {
      if(this._checkNetwork() && userAddress !== undefined){
        // must await on this, otherwise polling will start before intialization is complete, and contract defined
        await this._intializeEthers(); 
        this._startPollingData();
      }
    });
  }

  setDisplayMintForm = (isOpen: boolean): void => {
    this.setState({displayMintForm: isOpen });
  }

  setMintSubmit = (submitted: boolean, claimDiscount: boolean): void => {
    const { disableMintButton } = this.state;
    this.setState({
      mintSubmit: submitted,
      displayMintForm: false,
      // if mintButton already disabled, leave it that way.
      // otherwise on submit disable (because input should be reset to 0), on cancel don't disable
      disableMintButton: disableMintButton ? disableMintButton : submitted, 
    }
      , () => {
      if(submitted){
        this.setState({
          messageStatus: Messages.TransactionPending
        })

        // TODO? - Rework this... clean up error messages on button clicks specifically
        this.setWarningMessage(MINT_IN_PROGRESS);

        if( claimDiscount ) {
          this._claimDiscountMints();
        } else {
          this._claim();
        }
      }
    })
  }

  setMintQuantity = (mintQuantity: number): void => {
    this.setState({
      mintQuantity
    })
  }

  setDisableMintButton = (disableMintButton: boolean): void => {
    this.setState({ disableMintButton });
  }

  setWarningMessage = (warningMessage: string | undefined): void => {
    this.setState({ warningMessage });
  }

  async _intializeEthers(): Promise<void> {
    // Initialize ethers by creating a provider using window.ethereum
    this._provider = await new ethers.providers.Web3Provider(window.ethereum);

    // initialize the contract using provider's and the token's artifact
    this._contract = await new ethers.Contract(
      CONTRACT_ADDRESS,
      TokenArtifact.abi,
      this._provider.getSigner(0)
    );
  }

  // This method checks if Metamask selected network is Localhost:8545 
  _checkNetwork(): boolean {
    const { messageStatus } = this.state;

    if(messageStatus === Messages.WalletMissing) {
      return false;
    }

    // valid network
    if (window.ethereum.networkVersion === process.env.REACT_APP_NETWORK_ID) {
      return true;
    }

    this.setState({ 
      messageStatus: Messages.NetworkError,
      errorMessage: `Connect Metamask to:\n ${process.env.REACT_APP_NETWORK_NAME}`
    });

    return false;
  }

  connectWallet = async (): Promise<void> => {
    // It returns a promise that will resolve to the user's address.
    let userAddress = undefined;
    try {
      await window.ethereum.enable();
      [userAddress] = await window.ethereum.request({ method: 'eth_requestAccounts' });
    } catch (err: any) {
      if( err.code === -32002 ) {
        this.setState({
          errorMessage: "Connection request already pending. Check Metamask.",
          messageStatus: Messages.TransactionError
        })
      }
      return
    }

    if (!this._checkNetwork()) {
      return;
    }

    this.web3 = new Web3(window.ethereum);
    const userBalance = parseFloat(this.web3.utils.fromWei(await this.web3.eth.getBalance(userAddress), 'ether'));
    
    this.setState({ 
      userBalance,
      messageStatus: Messages.WalletConnected,
    });

    this._initialize(userAddress);

    // reinitialize it whenever the user changes their account.
    window.ethereum.on("accountsChanged", ([newAddress]: [string]) => {
      this._stopPollingData();
      // `accountsChanged` event can be triggered with an undefined newAddress.
      // This happens when the user removes the Dapp from the: 
      // "Connected list of sites allowed access to your addresses"
      // (Metamask > Settings > Connections)
      // To avoid errors, we reset the dapp state 
      if (newAddress === undefined) {
        return this._resetState();
      }
      
      this._initialize(newAddress);
    });
  }

  disconnectWallet = (): void => {
    this._stopPollingData();
    this._resetState();
    // this._contract = undefined;
  }

  dismissMessage = (): void => {
    const { userAddress } = this.state;
    this.setState({ 
      messageStatus: userAddress ? Messages.WalletConnected : undefined,
      errorMessage: undefined
    });
  }

  async _getTokenData(): Promise<void> {
    const { userAddress } = this.state
    let mintPrice = 0;
    let mintDiscount = 0;
    let totalMinted = 0;
    let maxSupply = 0;

    if( this._contract !== undefined ){
      try {  
        mintPrice = parseFloat(Web3.utils.fromWei((await this._contract.getNFTPrice()).toString()));
        totalMinted = parseFloat( await this._contract._tokenIds());
        maxSupply = parseFloat(await this._contract.MAX_SUPPLY());
      } catch (err) {
        console.error("Error retrieving contract data. Contract might not be deployed. Error:\n", err)
        // this is error when metamask locked
        // Error: unknown account #0 (operation="getAddress", code=UNSUPPORTED_OPERATION, version=providers/5.5.0)
        this.setState({ 
          disableMintButton: true,
          errorMessage: "Error connecting to contract",
          warningMessage: "Error Connecting to contract",
          messageStatus: Messages.ContractError,
        });
        return;
      }

      if( userAddress ) {
        try {
          mintDiscount = parseFloat(Web3.utils.fromWei((await this._contract.getDiscount(userAddress)).toString()));
        } catch (err) {
          console.warn("Get discounts failed with error:\n", err);
        }
      }
    }

    let disableMint;
    let warningMessage;

    if(maxSupply - totalMinted <= 0) {
      disableMint = true;
      warningMessage = MINT_BUTTON_SOLD_OUT_MESSAGE;
    } else if ( userAddress ) {
      disableMint = false;
    } else {
      disableMint = true;
    }

    this.setState({
      disableMintButton: disableMint,
      warningMessage,
      totalMinted,
      maxSupply,
      mintDiscount,
      mintPrice,
    });
  }

  async _claimDiscountMints(): Promise<void> {
    const { mintDiscount, mintPrice } = this.state;

    try{
      const mintCost = Web3.utils.toWei((mintPrice - (mintDiscount*mintPrice)).toString(), 'ether');
      await this._contract.discount({ value: mintCost });
      this._claimSuccess();
    } catch (err){
      console.warn("Error claiming free mints with error:", err);
      this._claimError(err)
    }
  }

  async _claim(): Promise<void> {
    const { mintQuantity, mintPrice } = this.state;

    if(isNaN(mintQuantity) || isNaN(mintPrice)) {
      //handle user disconnecting wallet before metamask prompt opens
      this._claimError("Error minting")
    }
    else {
      const mintCost = mintQuantity*parseFloat(Web3.utils.toWei(mintPrice.toString(), 'ether')) ;

      try{
        await this._contract.purchase(mintQuantity, { value: mintCost.toString() });
        this._claimSuccess();
      } catch (err){
        this._claimError(err)
      }
      
    }
    this.setState({ mintSubmit: false });
  }

  _claimSuccess(): void {
    this.setState({
      mintQuantity: 0,
      mintSubmit: false,
      warningMessage: undefined,
      errorMessage: MINT_SUCCESS_MESSAGE,
      messageStatus: Messages.TransactionSuccess,
    })
  }
  
  _claimError(error: any): void {
    console.error("Transaction error:", error);

    let errorMessage
    if (error.code === ERROR_CODE_TX_REJECTED_BY_USER) {
      errorMessage = "User rejected transaction.";
    } else if (error.code === -32000 || error.data?.code === -32000) {
      // might also be Nonce too high code #. But seems like format is different?
      errorMessage = "Insufficient funds.";
    } else if(error.message.includes("Nonce too high.")){
      errorMessage = "Nonce too high.";
    }
      else {
      errorMessage = MINT_FAILED_MESSAGE;
    }

    this.setState({ 
      errorMessage,
      messageStatus: Messages.TransactionError,
      disableMintButton: false,
      mintQuantity: 0,
      mintSubmit: false,
      warningMessage: undefined,
    });
  }

  _startPollingData = (): void => {
    this._pollDataInterval = setInterval(() => this._getTokenData(), 30000);

    // run once immediately so we don't have to wait for it
    this._getTokenData();
  }

  _stopPollingData = (): void => {
    // eslint-disable-next-line @typescript-eslint/no-non-null-assertion
    clearInterval(this._pollDataInterval!);
    this._pollDataInterval = undefined;
  }

  _getRpcErrorMessage(error: any): void {
    // CURRENTLY UNUSED
    if (error.data) {
      return error.data.message;
    }

    return error.message;
  }

  _fromWei = (wei: number): number => {
    return parseFloat(this.web3.utils.fromWei(wei.toString(), 'ether'));
  }
}
