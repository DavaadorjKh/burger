//pages/ShippingPage/index.js
import React from "react";
import { connect } from "react-redux";
import Burger from "../../components/Burger";
import Button from "../../components/General/Button";
import css from "./style.module.css";
import ContactData from "../../components/ContactData";
import { Route } from "react-router-dom";

class ShippingPage extends React.Component {
  cancelOrder = () => {
    this.props.history.goBack();
  };
  showContactData = () => {
    this.props.history.replace("/ship/contact");
  };
  render() {
    return (
      <div className={css.ShippingPage}>
        <p style={{ fonstSize: "25px" }}>
          <strong>Your order</strong>
        </p>
        <p style={{ fonstSize: "25px" }}>
          <strong>Price: {this.props.price}</strong>
        </p>
        <Burger />
        <Button clicked={this.cancelOrder} btnType="Danger" text="Cancel" />
        <Button
          clicked={this.showContactData}
          btnType="Success"
          text="ShippingInfo"
        />
        <Route path="/ship/contact" render={() => <ContactData />} />
      </div>
    );
  }
}

const mapStateToProps = (state) => {
  return {
    price: state.burgerReducer.totalPrice,
  };
};

export default connect(mapStateToProps)(ShippingPage);
