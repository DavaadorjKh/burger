import ToolBar from "../../components/ToolBar";
import BurgerPage from "../BurgerPage";
import css from "./style.module.css";
import SideBar from "../../components/SideBar";
import OrderPage from "../OrderPage";
import React, { Component, Fragment } from "react";
import { Route, Switch } from "react-router-dom";
import ShippingPage from "../ShippingPage";
import LoginPage from "../LoginPage";
import SignupPage from "../SignupPage";
import { connect } from "react-redux";
import Logout from "../../components/Logout";
import { Redirect } from "react-router-dom/cjs/react-router-dom.min";
import * as actions from "../../redux/action/loginAction";
import * as signUpActions from "../../redux/action/signupActions";

class App extends Component {
  state = {
    showSideBar: false,
  };

  toggleSideBar = () => {
    this.setState((prevState) => {
      return { showSideBar: !prevState.showSideBar };
    });
  };

  componentDidMount = () => {
    const refreshToken = localStorage.getItem("refreshToken");
    const expireDate = new Date(localStorage.getItem("expireDate"));
    const token = localStorage.getItem("token");
    const userId = localStorage.getItem("userId");
    if (token) {
      if (expireDate > new Date()) {
        this.props.autoLogin(token, userId);
        this.props.autoLogout(expireDate.getTime() - new Date().getTime());
      } else {
        this.props.logout();
      }
    }
  };

  render() {
    return (
      <div>
        <ToolBar toggleSideBar={this.toggleSideBar} />
        <SideBar
          showSideBar={this.state.showSideBar}
          toggleSideBar={this.toggleSideBar}
        />
        <main className={css.Content}>
          {this.props.userId ? (
            <Switch>
              <Route path="/logout" component={Logout} />
              <Route path="/" exact component={BurgerPage} />
              <Route path="/order" component={OrderPage} />
              <Route path="/ship" component={ShippingPage} />
            </Switch>
          ) : (
            <Switch>
              <Route path="/signup" component={SignupPage} />
              <Route path="/login" component={LoginPage} />
              // route: match, location, history gesen 3 zuiliig props oor
              damjuuldag
              <Redirect to="/login" />
            </Switch>
          )}
        </main>
      </div>
    );
  }
}

const mapStateToProps = (state) => {
  return {
    userId: state.signupLoginReducer.userId,
  };
};

const mapDispatchToProps = (dispatch) => {
  return {
    autoLogin: (token, userId) =>
      dispatch(actions.loginUserSuccess(token, userId)),
    logout: () => dispatch(signUpActions.logout()),
    autoLogout: () => dispatch(signUpActions.autoLogout()),
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(App);
