import React from "react";
//Global
//import "./style.css"

//CSS Module
import styles from "./style.module.css";
import Logo from "../Logo";
import Menu from "../Menu";
import HamburgerMenu from "../HamburgerMenu";
const ToolBar = (props) => {
  return (
    //Global
    // <header className="ToolBar">

    //CSS Module
    <header className={styles.ToolBar}>
      <HamburgerMenu toggleSideBar={props.toggleSideBar} />
      <Logo />
      <nav className={styles.HideOnMobile}>
        <Menu />
      </nav>
    </header>
  );
};

export default ToolBar;
