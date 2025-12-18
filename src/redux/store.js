import { createStore, combineReducers } from "redux";
import libraryReducer from "./LibraryReducer";

const rootReducer = combineReducers({
  library: libraryReducer,
});

const store = createStore(
  rootReducer,
  window.__REDUX_DEVTOOLS_EXTENSION__ &&
    window.__REDUX_DEVTOOLS_EXTENSION__()
);

export default store;
