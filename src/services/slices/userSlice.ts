import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import {
  getUserApi,
  updateUserApi,
  logoutApi,
  loginUserApi,
  registerUserApi
} from '@api';
import { TUser } from '@utils-types';
import { setCookie, deleteCookie, getCookie } from '../../utils/cookie';

interface UserState {
  user: TUser | null;
  isAuthChecked: boolean;
  isLoading: boolean;
  error: string | null;
}

const initialState: UserState = {
  user: null,
  isAuthChecked: false,
  isLoading: false,
  error: null
};

export const userRegister = createAsyncThunk('user/register', registerUserApi);
export const userLogin = createAsyncThunk('user/login', loginUserApi);
export const userLogout = createAsyncThunk('user/logout', logoutApi);
export const getUser = createAsyncThunk('user/get', getUserApi);
export const userUpdate = createAsyncThunk('user/update', updateUserApi);

export const checkUserAuth = createAsyncThunk(
  'user/checkAuth',
  async (_, { dispatch }) => {
    try {
      const accessToken = getCookie('accessToken');

      if (!accessToken) {
        return null;
      }

      const response = await getUserApi();

      if (!response.success) {
        deleteCookie('accessToken');
        deleteCookie('refreshToken');
        return null;
      }

      return response.user;
    } catch (error) {
      console.error('Auth check failed:', error);
      deleteCookie('accessToken');
      deleteCookie('refreshToken');
      return null;
    }
  }
);

const handleAuthFulfilled = (
  state: UserState,
  action: PayloadAction<{
    success: boolean;
    user: TUser;
    accessToken: string;
    refreshToken: string;
  }>
) => {
  state.isLoading = false;
  if (action.payload.success) {
    state.user = action.payload.user;
    setCookie('accessToken', action.payload.accessToken);
    localStorage.setItem('refreshToken', action.payload.refreshToken);
  }
};

const handleUserFulfilled = (
  state: UserState,
  action: PayloadAction<{ success: boolean; user: TUser }>
) => {
  state.isLoading = false;
  if (action.payload.success) {
    state.user = action.payload.user;
  }
};

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    setAuthChecked: (state, action: PayloadAction<boolean>) => {
      state.isAuthChecked = action.payload;
    },
    setUser: (state, action: PayloadAction<TUser | null>) => {
      state.user = action.payload;
    },
    clearError: (state) => {
      state.error = null;
    }
  },
  extraReducers: (builder) => {
    const handlePending = (state: UserState) => {
      state.isLoading = true;
      state.error = null;
    };

    const handleRejected = (
      state: UserState,
      action: any,
      defaultMessage: string
    ) => {
      state.isLoading = false;
      state.error = action.error.message || defaultMessage;
    };

    builder
      .addCase(checkUserAuth.pending, handlePending)
      .addCase(checkUserAuth.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isAuthChecked = true;
        state.user = action.payload;
      })
      .addCase(checkUserAuth.rejected, (state) => {
        state.isLoading = false;
        state.isAuthChecked = true;
        state.user = null;
      })

      .addCase(userLogin.pending, handlePending)
      .addCase(userLogin.fulfilled, (state, action) => {
        handleAuthFulfilled(state, action);
      })
      .addCase(userLogin.rejected, (state, action) => {
        handleRejected(state, action, 'Ошибка входа');
      })

      .addCase(userRegister.pending, handlePending)
      .addCase(userRegister.fulfilled, (state, action) => {
        handleAuthFulfilled(state, action);
      })
      .addCase(userRegister.rejected, (state, action) => {
        handleRejected(state, action, 'Ошибка регистрации');
      })

      .addCase(userUpdate.pending, handlePending)
      .addCase(userUpdate.fulfilled, (state, action) => {
        handleUserFulfilled(state, action);
      })
      .addCase(userUpdate.rejected, (state, action) => {
        handleRejected(state, action, 'Ошибка обновления');
      })

      .addCase(userLogout.pending, handlePending)
      .addCase(userLogout.fulfilled, (state) => {
        state.isLoading = false;
        state.user = null;
        state.isAuthChecked = true;
        deleteCookie('accessToken');
        deleteCookie('refreshToken');
        localStorage.removeItem('refreshToken');
      })
      .addCase(userLogout.rejected, (state, action) => {
        handleRejected(state, action, 'Ошибка выхода');
      })

      .addCase(getUser.pending, handlePending)
      .addCase(getUser.fulfilled, (state, action) => {
        handleUserFulfilled(state, action);
      })
      .addCase(getUser.rejected, (state, action) => {
        handleRejected(state, action, 'Не удалось получить пользователя');
      });
  }
});

export const { setAuthChecked, setUser, clearError } = userSlice.actions;
export default userSlice.reducer;
