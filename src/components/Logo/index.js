import React from "react";
import css from "./style.module.css";
//ингэж import хийх нь зөв webpack-д хэлж байгаа юм.
import logoImage from "../../assets/images/burger-logo.png";

const Logo = () => {
  //src="../../assets/images/burger-logo.png" дотроо ингэж заах нь буруу зам одоохондоо л зөв webpack ажилласны дараа бол буруу
  return (
    <div className={css.Logo}>
      <img src={logoImage} />
    </div>
  );
};

export default Logo;
