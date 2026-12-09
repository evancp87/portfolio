import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  filterCleared,
  filterToggled,
  selectCategories,
  selectFilter,
} from '../features/projects/projectsSlice';

const Controls = () => {
  const dispatch = useDispatch();
  const categories = useSelector(selectCategories);
  const filter = useSelector(selectFilter);

  // A tech filter set by clicking a stack tag on a project card
  const techFilter = filter && !categories.includes(filter) ? filter : null;
  const buttons = techFilter ? [...categories, techFilter] : categories;

  return (
    <div className="controls">
      {buttons.map((value) => (
        <button
          key={value}
          type="button"
          className="controls__btn"
          aria-pressed={filter === value}
          onClick={() => dispatch(filterToggled(value))}
        >
          {value}
        </button>
      ))}
      <button
        type="button"
        className="controls__btn"
        onClick={() => dispatch(filterCleared())}
      >
        Show all
      </button>
    </div>
  );
};

export default Controls;
