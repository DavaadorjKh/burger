import axios from "axios";
const instance = axios.create({
  baseURL: "https://burger-a58aa-default-rtdb.firebaseio.com/",
});

export default instance;
