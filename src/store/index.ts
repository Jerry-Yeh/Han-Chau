import { configureStore } from '@reduxjs/toolkit';
import { persistStore, persistReducer } from 'redux-persist';
import storage from 'redux-persist/lib/storage';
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

const persistConfig = { key: 'root', storage, blacklist: ['user'] };

export const store = configureStore({
  reducer: persistReducer(persistConfig, rootReducer),
  middleware: [thunk],
});

export const persistor = persistStore(store);

export type AppDispatch = typeof store.dispatch;
export type RootState = ReturnType<typeof store.getState>;
