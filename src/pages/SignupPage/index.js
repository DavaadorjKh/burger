import React from "react";
import { Component } from "react";
import css from "./style.module.css";
import Button from "../../components/General/Button";
import { connect } from "react-redux";
import * as actions from "../../redux/action/signupActions";
import Spinner from "../../components/General/Spinner";
import { Redirect } from "react-router-dom/cjs/react-router-dom.min";

class SignupPage extends Component {
  state = {
    email: "",
    password1: "",
    password2: "",
    error: "",
  };
  signup = () => {
    if (this.state.password1 === this.state.password2) {
      this.props.signupUser(this.state.email, this.state.password1);
    } else this.setState({ error: "Нууц үгнүүд хоорондоо таарахгүй байна" });
  };
  changeEmail = (e) => {
    this.setState({ email: e.target.value });
  };
  changePassword1 = (e) => {
    this.setState({ password1: e.target.value });
  };
  changePassword2 = (e) => {
    this.setState({ password2: e.target.value });
  };

  render() {
    return (
      <div className={css.Signup}>
        {this.props.userId && <Redirect to="/" />}
        <h1>Бүртгэлийн форм</h1>
        <div>Та өөринй мэдээллээ оруулна уу</div>
        <input onChange={this.changeEmail} type="text" placeholder="email" />
        <input
          onChange={this.changePassword1}
          type="password"
          placeholder="password"
        />
        <input
          onChange={this.changePassword2}
          type="password"
          placeholder="repeat password"
        />
        {this.state.error && (
          <div style={{ color: "red" }}>{this.state.error}</div>
        )}
        {this.props.firebaseError && (
          <div style={{ color: "red" }}>{this.props.firebaseError}</div>
        )}
        {this.props.saving && <Spinner />}
        <Button text="Signup" btnType="Success" clicked={this.signup} />
      </div>
    );
  }
}

const mapDispatchToProps = (dispatch) => {
  return {
    signupUser: (email, password) =>
      dispatch(actions.signupUser(email, password)),
  };
};
const mapStateToProps = (state) => {
  return {
    saving: state.signupLoginReducer.saving,
    firebaseError: state.signupLoginReducer.firebaseError,
    userId: state.signupLoginReducer.userId,
  };
};
export default connect(mapStateToProps, mapDispatchToProps)(SignupPage);
