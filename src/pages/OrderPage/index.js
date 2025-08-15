//pages/OrderPage/index.js
import React, { Component } from "react";
import "./style.module.css";
import axios from "../../axios-order";
import Spinner from "../../components/General/Spinner";
import Order from "../../components/Order";
import { connect } from "react-redux";
import * as action from "../../redux/action/orderActions";

export class OrderPage extends Component {
  componentDidMount() {
    this.props.loadOrders(this.props.userId);

    // this.setState({ loading: true });
    // axios
    //   .get("/orders.json")
    //   .then((res) => {
    //     this.setState({ orders: Object.entries(res.data).reverse() });
    //   })
    //   .catch((err) => console.log(err))
    //   .finally(() => {
    //     this.setState({ loading: false });
    //   });
  }

  render() {
    return (
      <div>
        {this.props.loading ? (
          <Spinner />
        ) : (
          this.props.orders.map((el) => <Order key={el[0]} order={el[1]} />)
        )}
      </div>
    );
  }
}

const mapStateToProps = (state) => {
  return {
    orders: state.orderReducer.orders,
    loading: state.orderReducer.loading,
    userId: state.signupLoginReducer.userId,
  };
};

const mapDispatchToProps = (dispatch) => {
  return {
    loadOrders: (userId) => dispatch(action.loadOrders(userId)),
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(OrderPage);
