import { configureStore } from '@reduxjs/toolkit';
import { persistStore } from 'redux-persist';
import { combineReducers } from 'redux';
import thunk from 'redux-thunk';

import languageReducer from './features/language';
import userReducer from './features/user';
import exerciseReducer from './features/exercise';
import loadingReducer from './features/loading';

const rootReducer = combineReducers({
  user: userReducer,
  language: languageReducer,
  exercise: exerciseReducer,
  loading: loadingReducer,
});

export const store = configureStore({
  reducer: rootReducer,
  middleware: [thunk],
});

export const persistor = persistStore(store);

export type AppDispatch = typeof store.dispatch;
export type RootState = ReturnType<typeof store.getState>;
