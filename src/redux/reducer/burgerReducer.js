const initialState = {
  ingredients: { salad: 0, cheese: 0, bacon: 0, meat: 0 },
  totalPrice: 1000,
  purchasing: false,
  INGREDIENTS_NAMES: {
    bacon: "Гахайн мах",
    cheese: "Бяслаг",
    meat: "Үхрийн мах",
    salad: "Салад",
  },
};
const INGREDIENTS_PRICE = { salad: 150, cheese: 250, bacon: 800, meat: 1500 };

const reducer = (state = initialState, action) => {
  if (action.type === "ADD_INGREDIENT") {
    const newIngredients = { ...state.ingredients };
    newIngredients[action.ortsNer]++;
    const newPrice = state.totalPrice + INGREDIENTS_PRICE[action.ortsNer];

    return {
      ...state,
      ingredients: {
        ...state.ingredients,
        [action.ortsNer]: state.ingredients[action.ortsNer] + 1,
      },
      totalPrice: newPrice,
      purchasing: true,
    };
  } else if (action.type === "REMOVE_INGREDIENT") {
    const currentCount = state.ingredients[action.ortsNer];
    if (currentCount <= 0) return state;

    const updatedCount = currentCount - 1;
    const updatedIngredients = {
      ...state.ingredients,
      [action.ortsNer]: updatedCount,
    };
    const updatedPrice = state.totalPrice - INGREDIENTS_PRICE[action.ortsNer];

    return {
      ...state,
      ingredients: updatedIngredients,
      totalPrice: updatedPrice,
      purchasing: updatedPrice > 1000,
    };
  }
  return state;
};

export default reducer;
