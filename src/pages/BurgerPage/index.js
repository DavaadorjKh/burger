//pages/BurgerPage/index.js
import React, { Component } from "react";
import Burger from "../../components/Burger";
import BuildControls from "../../components/BuildControls";
import Modal from "../../components/General/Modal";
import OrderSummary from "../../components/OrderSummary";
import axios from "../../axios-order"; // өөрөө үүсгэсэн axios-ийн instance-ийг ашиглана
import Spinner from "../../components/General/Spinner";

class BurgerBuilder extends Component {
  state = {
    confirmOrder: false,
  };

  // componentDidMount() {
  //   this.setState({ loading: true });
  //   axios
  //     .get("/orders.json")
  //     .then((res) => {
  //       const arr = Object.entries(res.data);
  //       arr.forEach((el) => {});
  //     })
  //     .catch((err) => console.log(err))
  //     .finally(() => {
  //       this.setState({ loading: false });
  //     });
  // }

  // ortsNemeh = (type) => {
  //   //setState дээр ingredients обьектыг өөрийг нь ашиглаж болохгүй
  //   //учир нь setState дотор ingredients хаяг доторх зүйлс нь өөрчлөгдсөн ч санах ойн хаяг өөрчлөгдөхгүй ийм рендер хийхгүй
  //   //Иймд заавал өөр буюу шинэ обьектыг хуулбарлаж үүсгээд ашилглана spread operator ашиглана.
  //   const newIngredients = { ...this.props.burgeriinOrts };
  //   newIngredients[type]++;
  //   const newPrice = this.props.niitUne + INGREDIENTS_PRICE[type];
  //   this.setState({
  //     purchasing: true,
  //     totalPrice: newPrice,
  //     ingredients: newIngredients,
  //   });
  // };

  // ortsHasah = (type) => {
  //   if (this.props.burgeriinOrts[type] > 0) {
  //     const newIngredients = { ...this.props.burgeriinOrts };
  //     newIngredients[type]--;
  //     const newPrice = this.props.niitUne - INGREDIENTS_PRICE[type];
  //     this.setState({
  //       purchasing: newPrice > 1000,
  //       totalPrice: newPrice,
  //       ingredients: newIngredients,
  //     });
  //   }
  // };

  showConfirmModal = () => {
    this.setState({ confirmOrder: true });
  };

  closeConfirmModal = () => {
    this.setState({ confirmOrder: false });
  };

  continueOrder = () => {
    this.props.history.push("/ship");
  };

  render() {
    console.log(this.props);
    return (
      <div>
        <Modal
          closeConfirmModal={this.closeConfirmModal}
          show={this.state.confirmOrder}
        >
          {this.state.loading ? (
            <Spinner />
          ) : (
            <OrderSummary
              onContinue={this.continueOrder}
              closeConfirmModal={this.closeConfirmModal}
            />
          )}
        </Modal>

        <Burger ingredients={this.props.burgeriinOrts} />
        <BuildControls
          showConfirmModal={this.showConfirmModal}
          closeConfirmModal={this.closeConfirmModal}
        />
      </div>
    );
  }
}
// //ene page-ийн props руу global store дотор байгаа state.ingredients -ийг burgeriinOrts нэртэйгээр state.totalPrice -ийг niitUne нэртэйгээр дамжуул гэсэн утгыг илрхийлнэ
// //<BurgerBuilder burgeriinOrts = {state.ingredients} niitUne = {state.totalPrice}/>
// const mapStateToProps = (state) => {
//   return {
//     burgeriinOrts: state.ingredients,
//     niitUne: state.totalPrice,
//     purchasing: state.purchasing,
//     INGREDIENTS_NAMES: state.INGREDIENTS_NAMES,
//   };
// };

// const mapDispatchToPRops = (dispatch) => {
//   return {
//     burgertOrtsNem: (ortsNer) => dispatch(actions.addIngerdient(ortsNer)),
//     burgereesOrtsHas: (ortsNer) => dispatch(actions.removeIngerdient(ortsNer)),
//   };
// };

export default BurgerBuilder; // connect function буцаана тэр function -д нь BurgerBuiled-ийг дамжуулна
