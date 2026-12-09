import { configureStore } from '@reduxjs/toolkit';
import projectsReducer from '../features/projects/projectsSlice';
import contactReducer from '../features/contact/contactSlice';

// A factory so tests can create a fresh store, optionally with preloaded state.
// RTK's defaults (thunk + dev-only immutability/serializability checks and
// Redux DevTools support) are kept as-is.
export const makeStore = (preloadedState) =>
  configureStore({
    reducer: {
      projects: projectsReducer,
      contact: contactReducer,
    },
    preloadedState,
  });

const store = makeStore();

export default store;
