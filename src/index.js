import React from "react";
import ReactDOM from "react-dom"; // 👈 зөв импортыг ашиглаж байна
import "./index.css";
import App from "./pages/App";
import reportWebVitals from "./reportWebVitals";
import { BrowserRouter } from "react-router-dom";
import { createStore, applyMiddleware, compose, combineReducers } from "redux";
import { Provider } from "react-redux";
import burgerReducer from "./redux/reducer/burgerReducer";
import orderReducer from "./redux/reducer/orderReducer";
import signupLoginReducer from "./redux/reducer/signupLoginReducer";
import thunk from "redux-thunk";

const loggerMiddleware = (store) => {
  return (next) => {
    return (action) => {
      console.log("MyLoggerMiddleware: Dispatching ==>", action);
      console.log("MyLoggerMiddleware: State before: ", store.getState());
      const result = next(action);
      console.log("MyLoggerMiddleware: State after: ", store.getState());
      return result;
    };
  };
};

const composeEnhancers = window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__ || compose;

const reducers = combineReducers({
  burgerReducer: burgerReducer,
  orderReducer: orderReducer,
  signupLoginReducer,
});

const middlewares = [loggerMiddleware, thunk];
const store = createStore(
  reducers,
  composeEnhancers(applyMiddleware(...middlewares))
);
// React 16 -ийн синтакс: ReactDOM.render
ReactDOM.render(
  <Provider store={store}>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </Provider>,
  document.getElementById("root")
);

// Performance log (хааяа ашигладаг тул орхиж болно)
reportWebVitals();
