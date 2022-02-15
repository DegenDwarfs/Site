import React, { useState, useRef } from "react";

import Hamburger from "./Hamburger";

// import { useOnClickOutside } from "./ClickOutside";
import { ConnectWallet } from "../buttons/ConnectWallet";
import { MessageSwitch } from "../messages/MessageSwitch";
import { NavigationProps } from "../sections/Mint";
import { SectionLinks } from "./SectionLinks";

const Menu = (props: NavigationProps): React.ReactElement => {
  const [open, setOpen] = useState<boolean>(false);
  const node = useRef<HTMLDivElement>(null);
  const close = (name: string ): void =>  {
    console.log('Success - name:', name)
    setOpen(false);
    props.buttonClicked(name);
  }

  // Currently not using as menu only on mobile... and forms are unwantedly triggering close
  // useOnClickOutside(node, () => setOpen(false)); 

  return (
    <div className="menu-wrapper" ref={node}>
      <nav className={ `nav-menu ${open ? "open" : "closed"}`}>
        <SectionLinks buttonClicked={ close } />
        <div className="token-interaction-container">
        </div>
        <MessageSwitch />
        <ConnectWallet />
      </nav>
      <Hamburger open={open} setOpen={setOpen} />
    </div>
  );
};

export default Menu;