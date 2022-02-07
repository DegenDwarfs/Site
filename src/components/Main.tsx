import * as React from 'react'
import { AbiItem } from 'web3-utils'
import Web3 from 'web3'
// import * as abi from "./ABI/iDegendWarfs.json";
import Dashboard from './Dashboard/Dashboard'
import * as fs from "fs";
const buyer_Addr = "0x10A785F06ba3b475c8CEa3D1666245c36Ba50F27";
// import abi from './ABI/IDegenDwarfs.json';

const { abi } = require('./ABI/IDegenDwarfs.json');

interface Props {

}

interface State {
    account: string,
    buyerCont: any,
    web3Connected: boolean,
    networkID: number,
    minted: number
}

declare let window: any;

class Main extends React.Component<Props, State> {
    constructor(props: any) {
        super(props)
        this.state = {
            account: "Not Connected",
            buyerCont: null,
            web3Connected: false,
            networkID: 4,
            minted: 1,
        }
        this.buyNFT = this.buyNFT.bind(this);
    }

    async componentDidMount() {
        if (window.ethereum) {
            window.web3 = new Web3(window.ethereum)
            await window.ethereum.enable()
        } else if (window.web3) {
            window.web3 = new Web3(window.web3.currentProvider)
        } else {
            window.alert('Non-Ethereum browser detected. You should consider trying MetaMask!')
        }

        const web3 = window.web3
        const accounts = await web3.eth.getAccounts()
        this.setState({account: accounts[0]})

        const networkId = await web3.eth.net.getId()
        console.log(networkId, "current networkID")
        if (networkId === this.state.networkID) {
            const DegenDwarfsCont = new web3.eth.Contract(abi as AbiItem[], buyer_Addr)
            this.setState({buyerCont: DegenDwarfsCont})
            this.setState({web3Connected: true})
            this.setState({minted: await this.state.buyerCont.methods.totalSupply()})
        } else {
            window.alert('Smart contract not deployed to detected network.')
        }
    }

    buyNFT = async (numb: any) => { // enforce the use of a none 0 int here
        console.log(this.state.web3Connected, "ABI connected")
        console.log(this.state.networkID, "state network ID")
        //make sure ABI is connected and that numb is between 1 and 10 (inclusive) and an int
        if((this.state.web3Connected && Number.isInteger(numb)) && (0 < numb && numb < 11)) {
            await this.state.buyerCont.methods.claim(numb).send({from: this.state.account, value: 42000000000000000 * numb})
        } else {
            await this.componentDidMount()
        }
    }

    render() {
        const globalProps = {
            NFT : this.buyNFT,
            account: this.state.account,
            minted: this.state.minted,
        }

        return (
            <Dashboard {...globalProps}/>
        )
    }
}
export default Main