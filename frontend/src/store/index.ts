import { configureStore } from '@reduxjs/toolkit';

import { createAPI } from '../api';
import { rootReducer } from './root-reducer';
import { fetchOffers, fetchUserStatus } from './action';
import { setNoAuth } from './user-process/user-process';
import { Token } from '../utils';
import history from '../history';

const api = createAPI();
const store = configureStore({
  reducer: rootReducer,
  middleware: (getDefaultMiddleware) => getDefaultMiddleware({
    thunk: {
      extraArgument: {
        api,
        history
      },
    },
  }),
});

const loadOffers = () => {
  void store.dispatch(fetchOffers()).catch(() => undefined);
};

if (Token.get()) {
  void store.dispatch(fetchUserStatus())
    .catch(() => undefined)
    .finally(loadOffers);
} else {
  store.dispatch(setNoAuth());
  loadOffers();
}

export default store;
