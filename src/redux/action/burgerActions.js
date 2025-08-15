export const addIngerdient = (ortsNer) => {
  return {
    type: "ADD_INGREDIENT",
    ortsNer,
  };
};

export const removeIngerdient = (ortsNer) => {
  return {
    type: "REMOVE_INGREDIENT",
    ortsNer,
  };
};
