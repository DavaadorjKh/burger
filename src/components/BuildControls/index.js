import React from "react";
import css from "./style.module.css";
import BuildControl from "../BuildControl";
import { connect } from "react-redux";
import * as actions from "../../redux/action/burgerActions";

const BuildControls = (props) => {
  const disabledIngredients = { ...props.ingredients };
  for (let key in disabledIngredients) {
    disabledIngredients[key] = disabledIngredients[key] <= 0;
  }
  return (
    <div className={css.BuildControls}>
      <p>
        Бургерийн үнэ: <strong>{props.totalPrice}</strong>
      </p>

      {Object.keys(props.ingredientsNames).map((el) => (
        <BuildControl
          key={el}
          type={el}
          orts={props.ingredientsNames[el]}
          ortsNemeh={props.ortsNemeh}
          ortsHasah={props.ortsHasah}
          disabledIngredients={disabledIngredients}
        />
      ))}
      <button
        disabled={props.disabled}
        className={css.OrderButton}
        onClick={props.showConfirmModal}
      >
        ЗАХИАЛАХ
      </button>
    </div>
  );
};
const mapStateToProps = (state) => {
  return {
    ingredients: state.burgerReducer.ingredients,
    totalPrice: state.burgerReducer.totalPrice,
    purchasing: state.burgerReducer.purchasing,
    ingredientsNames: state.burgerReducer.INGREDIENTS_NAMES,
  };
};

const mapDispatchToPRops = (dispatch) => {
  return {
    ortsNemeh: (ortsNer) => dispatch(actions.addIngerdient(ortsNer)),
    ortsHasah: (ortsNer) => dispatch(actions.removeIngerdient(ortsNer)),
  };
};

export default connect(mapStateToProps, mapDispatchToPRops)(BuildControls);
