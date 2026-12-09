import { describe, expect, it } from 'vitest';
import { makeStore } from '../../store/store';
import reducer, {
  filterCleared,
  filterToggled,
  selectCategories,
  selectVisibleProjects,
} from './projectsSlice';

const items = [
  { slug: 'a', categories: ['Professional', 'Frontend'], stack: ['React'] },
  { slug: 'b', categories: ['Personal', 'Frontend'], stack: ['Redux', 'React'] },
  { slug: 'c', categories: ['Professional', 'Full-Stack'], stack: ['Node'] },
];

const stateWith = (filter) => ({ projects: { items, filter } });
const slugs = (projects) => projects.map((p) => p.slug);

describe('projects reducer', () => {
  it('loads projects.json and starts unfiltered', () => {
    const state = makeStore().getState().projects;
    expect(state.items.length).toBeGreaterThan(0);
    expect(state.filter).toBe('');
  });

  it('sets a filter, and clears it when the same filter is toggled again', () => {
    let state = reducer({ items, filter: '' }, filterToggled('React'));
    expect(state.filter).toBe('React');

    state = reducer(state, filterToggled('React'));
    expect(state.filter).toBe('');
  });

  it('switches directly between filters', () => {
    const state = reducer({ items, filter: 'React' }, filterToggled('Node'));
    expect(state.filter).toBe('Node');
  });

  it('clears the filter', () => {
    const state = reducer({ items, filter: 'React' }, filterCleared());
    expect(state.filter).toBe('');
  });
});

describe('selectVisibleProjects', () => {
  it('returns every project when there is no filter', () => {
    expect(slugs(selectVisibleProjects(stateWith('')))).toEqual(['a', 'b', 'c']);
  });

  it('filters by category', () => {
    expect(slugs(selectVisibleProjects(stateWith('Professional')))).toEqual([
      'a',
      'c',
    ]);
  });

  it('filters by tech in the stack', () => {
    expect(slugs(selectVisibleProjects(stateWith('Redux')))).toEqual(['b']);
  });

  it('is memoised: the same state returns the same array', () => {
    const state = stateWith('React');
    expect(selectVisibleProjects(state)).toBe(selectVisibleProjects(state));
  });
});

describe('selectCategories', () => {
  it('lists unique categories in first-seen order', () => {
    expect(selectCategories(stateWith(''))).toEqual([
      'Professional',
      'Frontend',
      'Personal',
      'Full-Stack',
    ]);
  });
});
