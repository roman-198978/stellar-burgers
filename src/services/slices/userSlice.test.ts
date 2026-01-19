import reducer, { 
  checkUserAuth, 
  userLogin, 
  userRegister, 
  userLogout 
} from './userSlice';

describe('Тестирование userSlice', () => {
  const initialState = {
    user: null,
    isAuthChecked: false,
    isLoading: false,
    error: null
  };

  describe('checkUserAuth', () => {
    it('pending: isLoading = true', () => {
      const action = { type: checkUserAuth.pending.type };
      const state = reducer(initialState, action);
      expect(state.isLoading).toBe(true);
    });

    it('fulfilled: сохраняет пользователя, isLoading = false', () => {
      const mockResponse = {
        success: true,
        user: { name: 'Test', email: 'test@test.com' }
      };
      const action = {
        type: checkUserAuth.fulfilled.type,
        payload: mockResponse
      };
      const state = reducer({ ...initialState, isLoading: true }, action);
      expect(state.isLoading).toBe(false);
      expect(state.user).toEqual(mockResponse.user);
    });

    it('rejected: isLoading = false', () => {
      const action = { type: checkUserAuth.rejected.type };
      const state = reducer({ ...initialState, isLoading: true }, action);
      expect(state.isLoading).toBe(false);
    });
  });

  describe('userLogin', () => {
    it('pending: isLoading = true', () => {
      const action = { type: userLogin.pending.type };
      const state = reducer(initialState, action);
      expect(state.isLoading).toBe(true);
    });

    it('fulfilled: сохраняет пользователя, isLoading = false', () => {
      const mockResponse = {
        success: true,
        user: { name: 'User', email: 'user@test.com' }
      };
      const action = {
        type: userLogin.fulfilled.type,
        payload: mockResponse
      };
      const state = reducer({ ...initialState, isLoading: true }, action);
      expect(state.isLoading).toBe(false);
      expect(state.user).toEqual(mockResponse.user);
    });

    it('rejected: сохраняет ошибку, isLoading = false', () => {
      const action = {
        type: userLogin.rejected.type,
        error: { message: 'Ошибка входа' }
      };
      const state = reducer({ ...initialState, isLoading: true }, action);
      expect(state.isLoading).toBe(false);
      expect(state.error).toBe('Ошибка входа');
    });
  });

  describe('userRegister', () => {
    it('pending: isLoading = true', () => {
      const action = { type: userRegister.pending.type };
      const state = reducer(initialState, action);
      expect(state.isLoading).toBe(true);
    });

    it('fulfilled: сохраняет пользователя, isLoading = false', () => {
      const mockResponse = {
        success: true,
        user: { name: 'New', email: 'new@test.com' }
      };
      const action = {
        type: userRegister.fulfilled.type,
        payload: mockResponse
      };
      const state = reducer({ ...initialState, isLoading: true }, action);
      expect(state.isLoading).toBe(false);
      expect(state.user).toEqual(mockResponse.user);
    });
  });

  describe('userLogout', () => {
    it('pending: isLoading = true', () => {
      const action = { type: userLogout.pending.type };
      const state = reducer(initialState, action);
      expect(state.isLoading).toBe(true);
    });

    it('fulfilled: очищает пользователя, isLoading = false', () => {
      const action = { type: userLogout.fulfilled.type };
      const state = reducer({ 
        ...initialState, 
        isLoading: true,
        user: { name: 'Test', email: 'test@test.com' }
      }, action);
      expect(state.isLoading).toBe(false);
      expect(state.user).toBeNull();
    });
  });
});
