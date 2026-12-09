import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';

export const WEB3FORMS_URL = 'https://api.web3forms.com/submit';
// Web3Forms access keys are public by design; they only allow sending to the
// inbox registered with the key.
const WEB3FORMS_ACCESS_KEY = 'd42806d5-a27e-4db5-a11c-183f4bec2ee0';

export const submitContactForm = createAsyncThunk(
  'contact/submit',
  async ({ name, email, message }, { rejectWithValue }) => {
    const body = new FormData();
    body.append('access_key', WEB3FORMS_ACCESS_KEY);
    body.append('name', name);
    body.append('email', email);
    body.append('message', message);

    try {
      const response = await fetch(WEB3FORMS_URL, { method: 'POST', body });
      const result = await response.json();
      if (!result.success) {
        return rejectWithValue(result.message || 'Submission failed');
      }
      return result;
    } catch {
      return rejectWithValue('Network error');
    }
  },
  {
    // Ignore double submits while a request is in flight
    condition: (_, { getState }) => getState().contact.status !== 'pending',
  }
);

const initialState = {
  status: 'idle', // 'idle' | 'pending' | 'succeeded' | 'failed'
  error: null,
};

const contactSlice = createSlice({
  name: 'contact',
  initialState,
  reducers: {
    statusReset: () => initialState,
  },
  extraReducers: (builder) => {
    builder
      .addCase(submitContactForm.pending, (state) => {
        state.status = 'pending';
        state.error = null;
      })
      .addCase(submitContactForm.fulfilled, (state) => {
        state.status = 'succeeded';
      })
      .addCase(submitContactForm.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload ?? action.error.message;
      });
  },
});

export const { statusReset } = contactSlice.actions;

export const selectContactStatus = (state) => state.contact.status;

export default contactSlice.reducer;
