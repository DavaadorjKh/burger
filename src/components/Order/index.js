//componets/order/index.js
import React from "react";
import css from "./style.module.css";
const Order = (props) => {
  return (
    <div className={css.Order}>
      <p>
        Орц: Гахайн мах: {props.order.ingredients?.bacon || 0}, Салад:{" "}
        {props.order.ingredients?.salad || 0}, Үхрийн мах:{" "}
        {props.order.ingredients?.meat || 0}, Бяслаг:{" "}
        {props.order.ingredients?.cheese || 0}
      </p>
      <p>
        Хаяг: {props.order.address.name} | {props.order.address.street} |{" "}
        {props.order.address.city}
      </p>
      <p>
        Үнийн дүн: <strong>{props.order.price}</strong>{" "}
      </p>
    </div>
  );
};
export default Order;
