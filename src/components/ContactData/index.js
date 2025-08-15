// components/ContactData/index.js
import React from "react";
import { connect } from "react-redux";
import css from "./style.module.css";
import Button from "../General/Button";
import axios from "../../axios-order";
import Spinner from "../General/Spinner";
import { withRouter } from "react-router-dom";
import * as actions from "../../redux/action/orderActions";

class ContactData extends React.Component {
  state = {
    name: null,
    city: null,
    street: null,
  };
  changeName = (e) => {
    this.setState({ name: e.target.value });
  };
  changeCity = (e) => {
    this.setState({ city: e.target.value });
  };
  changeStreet = (e) => {
    this.setState({ street: e.target.value });
  };

  componentDidUpdate() {
    if (
      !this.props.newOrderStatus.error &&
      this.props.newOrderStatus.finished
    ) {
      this.props.history.replace("/order");
    }
  }

  saveOrder = () => {
    const newOrder = {
      userId: this.props.userId,
      ingredients: this.props.ingredients,
      price: this.props.price,
      address: {
        name: this.state.name,
        city: this.state.city,
        street: this.state.street,
      },
    };
    console.log("newOrder ====> ", newOrder);
    this.props.saveOrderAction(newOrder);
    // console.log("object :>> ", order);
    // this.setState({ loading: true });
    // // өөрийн үүсгэсэн
    // axios
    //   .post("/orders.json", order)
    //   .then((response) => {
    //     console.log("Oder done!");
    //   })
    //   .catch((error) => {
    //     console.log("Order failed!: " + error);
    //   })
    //   .finally(() => {
    //     this.setState({ loading: false });
    //     this.props.history.replace("/order");
    //   });
  };
  render() {
    return (
      <div className={css.ContactData}>
        <div>
          {this.props.newOrderStatus.error &&
            `Error: ${this.props.newOrderStatus.error}`}
        </div>
        {this.props.newOrderStatus.saving ? (
          <Spinner />
        ) : (
          <div>
            <input
              onChange={this.changeName}
              type="text"
              name="name"
              placeholder="Your name"
            />
            <input
              onChange={this.changeCity}
              type="text"
              name="city"
              placeholder="Your city"
            />
            <input
              onChange={this.changeStreet}
              type="text"
              name="street"
              placeholder="Your street name"
            />
          </div>
        )}
        <Button text="Send" btnType="Success" clicked={this.saveOrder} />
      </div>
    );
  }
}

const mapStateToProps = (state) => {
  return {
    price: state.burgerReducer.totalPrice,
    ingredients: state.burgerReducer.ingredients,
    newOrderStatus: state.orderReducer.newOrder,
    userId: state.signupLoginReducer.userId,
  };
};

const mapDispatchToProps = (dispatch) => {
  return {
    saveOrderAction: (newOrder) => dispatch(actions.saveOrder(newOrder)),
  };
};

export default connect(
  mapStateToProps,
  mapDispatchToProps
)(withRouter(ContactData));
