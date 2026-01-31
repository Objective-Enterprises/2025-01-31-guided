//EXPLAIN THE WHOLE CODE
import { createStore, combineReducers, applyMiddleware } from "redux";
import thunk from "redux-thunk";
import { composeWithDevTools } from "redux-devtools-extension";
import { fetchProductDetailsReducer, listProductsReducer } from "./reducers/productReducers";
import {
  userLoginReducer,
  userLogoutReducer,
} from "./reducers/userReducers";

//WRITE YOUR CODE HERE

const reducer = combineReducers({
  login: userLoginReducer,
  logout: userLogoutReducer,
  products: listProductsReducer,
  productDetails: fetchProductDetailsReducer
});


const userInfoFromLocalStorage = sessionStorage.getItem("userInfo")
  ? JSON.parse(localStorage.getItem("userInfo"))
  : null;

const localProducts = localStorage.getItem('products')
const products = localProducts ? JSON.parse(localProducts) : []

const localDetail = localStorage.getItem('detail')
const detail = localDetail ? JSON.parse(localDetail) : null

const initialState = {
  login: { userInfo: userInfoFromLocalStorage },
  products: {
    loading: false,
    products
  },
  productDetails: {
    loading: false,
    product: detail
  }
};
const middleware = [thunk];

const store = createStore(
  reducer,
  initialState,
  composeWithDevTools(applyMiddleware(...middleware))
);

export default store