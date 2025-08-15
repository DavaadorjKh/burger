import React from "react";
import css from "./style.module.css";
import Button from "../General/Button";
import { connect } from "react-redux";

const OrderSummary = (props) => {
  return (
    <div>
      <h3>Таны захилга</h3>
      <p>Таны сонгосон орцууд: </p>
      <ul>
        {Object.keys(props.ingredients).map((el) => (
          <li key={el}>
            {props.ingredientsNames[el]}: {props.ingredients[el]}
          </li>
        ))}
      </ul>
      <p>
        <strong>Захиалгын дүн: {props.totalPrice}₮</strong>
      </p>
      <p>Цаашаа үргэлжлүүлэх</p>
      <Button
        clicked={props.closeConfirmModal}
        btnType="Danger"
        text="Татгалзах"
      />
      <Button
        clicked={props.onContinue}
        btnType="Success"
        text="Үргэлжлүүлэх"
      />
    </div>
  );
};

const mapStateToProps = (state) => {
  return {
    ingredientsNames: state.burgerReducer.INGREDIENTS_NAMES,
    ingredients: state.burgerReducer.ingredients,
    totalPrice: state.burgerReducer.totalPrice,
  };
};

export default connect(mapStateToProps)(OrderSummary);
