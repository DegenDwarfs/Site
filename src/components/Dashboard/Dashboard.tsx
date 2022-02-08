import * as React from 'react'
import { Fragment } from 'react'
import ImageGallery from 'react-image-gallery'

const TWITTER_URL = "https://twitter.com/DegenDwarfs";
const DISCORD_URL = "https://discord.gg/JpKPhVN5Bk";

interface Props {
    NFT:Function,
    account: string,
    minted: number,
}

interface State {
    Stacks: number,
    mint: boolean,
    totalMint: number,
    modal: HTMLElement
}

class Dashboard extends React.Component<Props, State> {
    constructor(props: any) {
        super(props)
        this.state = {
            Stacks: 0,
            mint: false,
            totalMint: 6969,
            modal : document.getElementById("myModal")
        }

    }
    // getImages = () => {
    //     const images = [
    //         {
    //             original: 'assets/Profiles/0xFelix.webp',
    //             thumbnail: 'assets/Profiles/0xFelix.webp',
    //             originalHeight: 500,
    //             originalWidth: 500,
    //             thumbnailHeight: 100,
    //             thumbnailWidth: 100,
    //             description: "0xFelix",
    //             thumbnailTitle: "0xFelix"
    //         },
    //         {
    //             original: 'assets/Profiles/Arti.webp',
    //             thumbnail: 'assets/Profiles/Arti.webp',
    //             originalHeight: 500,
    //             originalWidth: 500,
    //             thumbnailHeight: 100,
    //             thumbnailWidth: 100,
    //             description: "Arti",
    //             thumbnailTitle: "Arti"
    //         },
    //         {
    //             original: 'assets/Profiles/BDB.webp',
    //             thumbnail: 'assets/Profiles/BDB.webp',
    //             originalHeight: 500,
    //             originalWidth: 500,
    //             thumbnailHeight: 100,
    //             thumbnailWidth: 100,
    //             description: "BDB",
    //             thumbnailTitle: "BDB"
    //         },
    //         {
    //             original: 'assets/Profiles/biddls.webp',
    //             thumbnail: 'assets/Profiles/biddls.webp',
    //             originalHeight: 500,
    //             originalWidth: 500,
    //             thumbnailHeight: 100,
    //             thumbnailWidth: 100,
    //             description: "biddls",
    //             thumbnailTitle: "biddls"
    //         },
    //         {
    //             original: 'assets/Profiles/Birds.webp',
    //             thumbnail: 'assets/Profiles/Birds.webp',
    //             originalHeight: 500,
    //             originalWidth: 500,
    //             thumbnailHeight: 100,
    //             thumbnailWidth: 100,
    //             description: "Birds",
    //             thumbnailTitle: "Birds"
    //         },
    //         {
    //             original: 'assets/Profiles/koala.webp',
    //             thumbnail: 'assets/Profiles/koala.webp',
    //             originalHeight: 500,
    //             originalWidth: 500,
    //             thumbnailHeight: 100,
    //             thumbnailWidth: 100,
    //             description: "koala",
    //             thumbnailTitle: "koala"
    //         },
    //         {
    //             original: 'assets/Profiles/senzor.webp',
    //             thumbnail: 'assets/Profiles/senzor.webp',
    //             originalHeight: 500,
    //             originalWidth: 500,
    //             thumbnailHeight: 100,
    //             thumbnailWidth: 100,
    //             description: "senzor",
    //             thumbnailTitle: "senzor"
    //         },
    //         {
    //             original: 'assets/Profiles/Uns3r.webp',
    //             thumbnail: 'assets/Profiles/Uns3r.webp',
    //             originalHeight: 500,
    //             originalWidth: 500,
    //             thumbnailHeight: 100,
    //             thumbnailWidth: 100,
    //             description: "Uns3r",
    //             thumbnailTitle: "Uns3r"
    //         }]
    //
    //     return images
    // }

    onClose = () => {
        // this.setState({ mint: !this.state.mint })
    }

    onClick = () => {
        this.props.NFT(1);
        // const popUp = false;
        //
        // if (popUp) {
        //     this.setState({ mint: true });
        // } else {
        //     console.log(this.state.account)
        // }
    }

    onSubmit = (e: any) => {
        // let input = Number(e.target.amount.value)
        // let val = input + this.state.Stacks
        //
        // this.setState({ Stacks: val, mint: !this.state.mint, minted: this.state.minted + input });
        //
        // this.props.NFT();
    }

    render() {

        return (
            <div className="body">
                <div className="header">
                    {/* <label onClick={() => this.setUser()}>{this.state.user} </label> */}
            {/* <label className="StackCount">{this.state.Stacks}</label> */}
                    <img src="./assets\Attributes\Socials.webp" className="social_Links" useMap="#Map" />
                    <map name="Map">
                        <area shape="rect" coords="35,0,140,130" href={TWITTER_URL} target="_blank"/>
                        <area shape="rect" coords="140, 0, 250, 250" href={DISCORD_URL} target="_blank"/>
                    </map>
                </div>

                {/*<div className="flameBlocks">*/}
                {/*    <img src="./assets\Attributes\Left_Flame_Small.gif" className="flame_left"/>*/}
                {/*    <p className="divider" />*/}
                {/*    <img src="./assets\Attributes\Right_Flame_Small.gif" className="flame_right" />*/}
                {/*</div>*/}
                <div className="Input_Form" onClick={e => this.onClick() }> </div>
                <div className="modal" style={{ display: this.state.mint ? "Block":"None"}}>
                    <div className="modal-content">
                        <button className="close" onClick={e => this.onClose()}>&times;</button>
                        <form className="Main_Form" onSubmit={e => { e.preventDefault(), this.onSubmit(e) }}>
                            <input name="amount" type="number" />
                            <input type="submit" />
                        </form>
                    </div>
                </div>
                {/*<div className="gallery">*/}
                {/*    <div className="row">*/}

                {/*    </div>*/}
                {/*    <div className="row_b">*/}
                {/*    </div>*/}
                {/*</div>*/}
            </div>

        )
    }
}

export default Dashboard