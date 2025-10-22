import { applyMiddleware, combineReducers, createStore } from "redux";
import basketReducer from "./basketReducer";
import restaurantReducer from "./restaurantReducer";
import { thunk } from "redux-thunk";

const rootReducers =combineReducers({basket: basketReducer, restaurant: restaurantReducer});
const store = createStore(rootReducers , applyMiddleware(thunk));

export default store;