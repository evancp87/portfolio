import { afterEach, describe, expect, it, vi } from 'vitest';
import { makeStore } from '../../store/store';
import { statusReset, submitContactForm, WEB3FORMS_URL } from './contactSlice';

const form = { name: 'Ada', email: 'ada@example.com', message: 'Hello!' };

const mockFetch = (impl) => {
  const fetchMock = vi.fn(impl);
  vi.stubGlobal('fetch', fetchMock);
  return fetchMock;
};

const respondWith = (json) => async () => ({ json: async () => json });

afterEach(() => {
  vi.unstubAllGlobals();
});

describe('submitContactForm', () => {
  it('posts the form with the access key and ends in "succeeded"', async () => {
    const fetchMock = mockFetch(respondWith({ success: true }));
    const store = makeStore();

    const promise = store.dispatch(submitContactForm(form));
    expect(store.getState().contact.status).toBe('pending');
    await promise;

    expect(store.getState().contact).toEqual({
      status: 'succeeded',
      error: null,
    });

    const [url, options] = fetchMock.mock.calls[0];
    expect(url).toBe(WEB3FORMS_URL);
    expect(options.method).toBe('POST');
    expect(options.body.get('access_key')).toBeTruthy();
    expect(options.body.get('email')).toBe(form.email);
    expect(options.body.get('message')).toBe(form.message);
  });

  it('ends in "failed" with the API message when Web3Forms rejects it', async () => {
    mockFetch(respondWith({ success: false, message: 'Invalid access key' }));
    const store = makeStore();

    await store.dispatch(submitContactForm(form));

    expect(store.getState().contact).toEqual({
      status: 'failed',
      error: 'Invalid access key',
    });
  });

  it('ends in "failed" when the network request throws', async () => {
    mockFetch(async () => {
      throw new TypeError('Failed to fetch');
    });
    const store = makeStore();

    await store.dispatch(submitContactForm(form));

    expect(store.getState().contact).toEqual({
      status: 'failed',
      error: 'Network error',
    });
  });

  it('ignores a second submit while the first is still pending', async () => {
    const fetchMock = mockFetch(respondWith({ success: true }));
    const store = makeStore();

    const first = store.dispatch(submitContactForm(form));
    const second = store.dispatch(submitContactForm(form));
    await Promise.all([first, second]);

    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(second.arg).toEqual(form);
    expect(store.getState().contact.status).toBe('succeeded');
  });

  it('can be reset back to idle', async () => {
    mockFetch(respondWith({ success: true }));
    const store = makeStore();

    await store.dispatch(submitContactForm(form));
    store.dispatch(statusReset());

    expect(store.getState().contact).toEqual({ status: 'idle', error: null });
  });
});
