import reducer, { fetchUserOrders, clearUserOrdersError, clearUserOrders } from './userOrdersSlice';

describe('Тестирование userOrdersSlice', () => {
  const initialState = {
    orders: [],
    isLoading: false,
    error: null
  };

  // Тест 1: pending
  it('должен устанавливать isLoading: true при начале загрузки', () => {
    const action = { type: fetchUserOrders.pending.type };
    const state = reducer(initialState, action);
    
    expect(state.isLoading).toBe(true);
    expect(state.error).toBeNull();
  });

  // Тест 2: fulfilled
  it('должен сохранять заказы и выключать загрузку при успешной загрузке', () => {
    const mockOrders = [
      {
        _id: '1',
        number: 12345,
        name: 'Space бургер',
        status: 'done',
        ingredients: [],
        createdAt: '2024-01-01',
        updatedAt: '2024-01-01'
      },
      {
        _id: '2',
        number: 67890,
        name: 'Лунный бургер',
        status: 'pending',
        ingredients: [],
        createdAt: '2024-01-02',
        updatedAt: '2024-01-02'
      }
    ];
    
    const action = {
      type: fetchUserOrders.fulfilled.type,
      payload: mockOrders
    };
    
    const loadingState = { ...initialState, isLoading: true };
    const state = reducer(loadingState, action);
    
    expect(state.isLoading).toBe(false);
    expect(state.orders).toEqual(mockOrders);
    expect(state.error).toBeNull();
  });

  // Тест 3: rejected
  it('должен сохранять ошибку при неудачной загрузке', () => {
    const errorMessage = 'Ошибка загрузки заказов';
    
    const action = {
      type: fetchUserOrders.rejected.type,
      payload: errorMessage
    };
    
    const loadingState = { ...initialState, isLoading: true };
    const state = reducer(loadingState, action);
    
    expect(state.isLoading).toBe(false);
    expect(state.error).toBe(errorMessage);
  });

  // Тест 4: clearUserOrdersError
  it('должен очищать ошибку через clearUserOrdersError', () => {
    const stateWithError = {
      orders: [],
      isLoading: false,
      error: 'Какая-то ошибка'
    };
    
    const state = reducer(stateWithError, clearUserOrdersError());
    expect(state.error).toBeNull();
  });

  // Тест 5: clearUserOrders
  it('должен очищать все заказы и ошибку через clearUserOrders', () => {
    const stateWithData = {
      orders: [
        {
          _id: '1',
          number: 12345,
          name: 'Тестовый бургер',
          status: 'done',
          ingredients: [],
          createdAt: '2024-01-01',
          updatedAt: '2024-01-01'
        }
      ],
      isLoading: false,
      error: 'Какая-то ошибка'
    };
    
    const state = reducer(stateWithData, clearUserOrders());
    
    expect(state.orders).toEqual([]);
    expect(state.error).toBeNull();
    expect(state.isLoading).toBe(false);
  });

  // Тест 6: очистка ошибки при начале новой загрузки
  it('должен очищать ошибку при начале новой загрузки', () => {
    const stateWithError = {
      orders: [],
      isLoading: false,
      error: 'Старая ошибка'
    };
    
    const action = { type: fetchUserOrders.pending.type };
    const state = reducer(stateWithError, action);
    
    expect(state.error).toBeNull();
    expect(state.isLoading).toBe(true);
  });
});
