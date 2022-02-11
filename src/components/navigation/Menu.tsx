import React, { useState, useRef } from "react";

import Hamburger from "./Hamburger";

// import { useOnClickOutside } from "./ClickOutside";
import { ConnectWallet } from "../buttons/ConnectWallet";
import { HeaderLinks } from "./HeaderLinks";
import { MessageSwitch } from "../messages/MessageSwitch";

const Menu = (): React.ReactElement => {
  const [open, setOpen] = useState<boolean>(false);
  const node = useRef<HTMLDivElement>(null);
  const close = (): void => setOpen(false);

  // Currently not using as menu only on mobile... and forms are unwantedly triggering close
  // useOnClickOutside(node, () => setOpen(false)); 

  return (
    <div className="menu-wrapper" ref={node}>
      <nav className={ `nav-menu ${open ? "open" : "closed"}`}>
        <HeaderLinks onClick={close} />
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