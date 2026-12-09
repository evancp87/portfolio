import { createSelector, createSlice } from '@reduxjs/toolkit';
import projectsData from '../../data/projects.json';

const initialState = {
  items: projectsData,
  // A category ("Professional") or a tech from a project's stack ("React")
  filter: '',
};

const projectsSlice = createSlice({
  name: 'projects',
  initialState,
  reducers: {
    // Selecting the active filter again clears it
    filterToggled: (state, action) => {
      state.filter = state.filter === action.payload ? '' : action.payload;
    },
    filterCleared: (state) => {
      state.filter = '';
    },
  },
});

export const { filterToggled, filterCleared } = projectsSlice.actions;

const selectItems = (state) => state.projects.items;
export const selectFilter = (state) => state.projects.filter;

// Category buttons, in the order they first appear in projects.json
export const selectCategories = createSelector([selectItems], (items) => [
  ...new Set(items.flatMap((project) => project.categories)),
]);

export const selectVisibleProjects = createSelector(
  [selectItems, selectFilter],
  (items, filter) =>
    filter
      ? items.filter(
          (project) =>
            project.categories.includes(filter) ||
            project.stack.includes(filter)
        )
      : items
);

export default projectsSlice.reducer;
