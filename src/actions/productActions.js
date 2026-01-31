//WRITE YOUR CODE HERE
import { GET_ALL_PRODUCTS_API, GET_ALL_USERS_API } from "../constants/backend"
import { START_PRODUCTS, FINISH_PRODUCTS, START_DETAIL, FINISH_DETAIL } from "../constants/productActionConstants"
import axios from 'axios'

export const listProducts = () => async (dispatch) => {
  dispatch({ type: START_PRODUCTS })
  const response = await axios.get(GET_ALL_PRODUCTS_API)
  const newProducts = JSON.stringify(response.data.data)
  localStorage.setItem('products', newProducts)
  dispatch({ type: FINISH_PRODUCTS, payload: response.data.data })
}

export const fetchProductDetails = (productId) => async (dispatch) => {
  dispatch({ type: START_DETAIL })
  const url = `${GET_ALL_PRODUCTS_API}/${productId}`
  const response = await axios.get(url)
  const newDetail = JSON.stringify(response.data.data)
  localStorage.setItem('detail', newDetail)
  dispatch({ type: FINISH_DETAIL, payload: response.data.data })
}
