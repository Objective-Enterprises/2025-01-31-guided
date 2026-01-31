//WRITE YOUR CODE HERE
import { START_PRODUCTS, FINISH_PRODUCTS, START_DETAIL, FINISH_DETAIL } from "../constants/productActionConstants"

export const listProductsReducer = (state = { products: [] }, action) => { 
  switch (action.type) {
    case START_PRODUCTS: {
      return { ...state, loading: true }
    }
    case FINISH_PRODUCTS: {
      return { ...state, loading: false, products: action.payload }
    }
    default: {
      return state
    }
  }
}

export const fetchProductDetailsReducer = (state = { product: {} }, action) => {
  switch (action.type) {
    case START_DETAIL: {
      return { ...state, loading: true }
    }
    case FINISH_DETAIL: {
      return { ...state, loading: false, success: true, product: action.payload }
    }
    default: {
      return state
    }
  }
}