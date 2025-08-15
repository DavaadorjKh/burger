//components/Burger/index.js
import React from "react";
import BurgerIngredient from "../BurgerIngredient";
import css from "./style.module.css";
import { withRouter } from "react-router-dom";
import { connect } from "react-redux";

const Burger = (props) => {
  let content = <p>Хачиртай талхны орцыг сонгоно уу...</p>;
  content = [];

  //entries нь тухайн обьектын аттрибутыг массив болгон хувиргаж өгнө
  const items = Object.entries(props.ingredients);

  content = items.map((e) => {
    const temp = [];
    for (let i = 0; i < e[1]; i++) {
      temp.push(<BurgerIngredient key={`${e[0]}${i + 1}`} type={e[0]} />);
    }
    return temp;
  });
  return (
    <div className={css.Burger}>
      <BurgerIngredient type="bread-top" />
      {content}
      <BurgerIngredient type="bread-bottom" />
    </div>
  );
};

const mapStateToProps = (state) => {
  return { ingredients: state.burgerReducer.ingredients };
};
//high order component
export default connect(mapStateToProps)(withRouter(Burger));
