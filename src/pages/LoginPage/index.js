import React from "react";
import { Component } from "react";
import css from "./style.module.css";
import Button from "../../components/General/Button";
import { connect } from "react-redux";
import * as actions from "../../redux/action/loginAction";
import Spinner from "../../components/General/Spinner";
import { Redirect } from "react-router-dom/cjs/react-router-dom.min";

class LoginPage extends Component {
  state = {
    email: "",
    password: "",
  };
  login = () => {
    this.props.login(this.state.email, this.state.password);
  };
  changeEmail = (e) => {
    this.setState({ email: e.target.value });
  };
  changePassword = (e) => {
    this.setState({ password: e.target.value });
  };
  render() {
    return (
      <div className={css.Login}>
        {this.props.userId && <Redirect to="/order" />}
        <input onChange={this.changeEmail} type="text" placeholder="email" />
        <input
          onChange={this.changePassword}
          type="password"
          placeholder="password"
        />
        {this.props.loggingIn && <Spinner />}
        {this.props.firebaseError && (
          <div color="red">
            {this.props.firebaseError} code: {this.props.firebaseErrorCode}
          </div>
        )}
        <Button text="Login" btnType="Success" clicked={this.login} />
      </div>
    );
  }
}

const mapDispatchToProps = (dispatch) => {
  return {
    login: (email, password) => dispatch(actions.loginUser(email, password)),
  };
};

const mapStateToProps = (state) => {
  return {
    loggingIn: state.signupLoginReducer.loggingIn,
    firebaseError: state.signupLoginReducer.firebaseError,
    firebaseErrorCode: state.signupLoginReducer.firebaseErrorCode,
    userId: state.signupLoginReducer.userId,
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(LoginPage);
