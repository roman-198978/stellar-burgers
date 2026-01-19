import reducer, { createOrder, getOrderByNumber, clearOrder } from './orderSlice';

describe('Тестирование orderSlice', () => {
  const initialState = {
    currentOrder: null,
    orderNumber: null,
    isLoading: false,
    error: null
  };

  describe('createOrder async thunk', () => {
    it('должен устанавливать isLoading: true при начале создания заказа', () => {
      const action = { type: createOrder.pending.type };
      const state = reducer(initialState, action);
      
      expect(state.isLoading).toBe(true);
      expect(state.error).toBeNull();
    });
    it('должен сохранять заказ и выключать загрузку при успешном создании', () => {
      const mockOrder = {
        order: {
          _id: '1',
          number: 12345,
          name: 'Space бургер',
          status: 'done',
          ingredients: [],
          createdAt: '2024-01-01',
          updatedAt: '2024-01-01'
        }
      };
      
      const action = {
        type: createOrder.fulfilled.type,
        payload: mockOrder
      };
      
      const loadingState = { ...initialState, isLoading: true };
      const state = reducer(loadingState, action);
      
      expect(state.isLoading).toBe(false);
      expect(state.currentOrder).toEqual(mockOrder.order);
      expect(state.orderNumber).toBe(12345);
      expect(state.error).toBeNull();
    });
    
    it('должен сохранять ошибку при неудачном создании заказа', () => {
      const action = {
        type: createOrder.rejected.type,
        error: { message: 'Не удалось создать заказ' }
      };
      
      const loadingState = { ...initialState, isLoading: true };
      const state = reducer(loadingState, action);
      
      expect(state.isLoading).toBe(false);
      expect(state.error).toBe('Не удалось создать заказ');
    });
  });

  describe('getOrderByNumber async thunk', () => {
    it('должен устанавливать isLoading: true при начале загрузки заказа', () => {
      const action = { type: getOrderByNumber.pending.type };
      const state = reducer(initialState, action);
      
      expect(state.isLoading).toBe(true);
      expect(state.error).toBeNull();
    });
    
    it('должен сохранять заказ и выключать загрузку при успешной загрузке', () => {
      const mockOrder = {
        _id: '2',
        number: 67890,
        name: 'Лунный бургер',
        status: 'pending',
        ingredients: [],
        createdAt: '2024-01-02',
        updatedAt: '2024-01-02'
      };
      
      const action = {
        type: getOrderByNumber.fulfilled.type,
        payload: mockOrder
      };
      
      const loadingState = { ...initialState, isLoading: true };
      const state = reducer(loadingState, action);
      
      expect(state.isLoading).toBe(false);
      expect(state.currentOrder).toEqual(mockOrder);
      expect(state.error).toBeNull();
    });
    
    it('должен сохранять ошибку при неудачной загрузке заказа', () => {
      const action = {
        type: getOrderByNumber.rejected.type,
        error: { message: 'Заказ не найден' }
      };
      
      const loadingState = { ...initialState, isLoading: true };
      const state = reducer(loadingState, action);
      
      expect(state.isLoading).toBe(false);
      expect(state.error).toBe('Заказ не найден');
    });
  });

  describe('clearOrder action', () => {
    
    it('должен очищать заказ и ошибку', () => {
      const stateWithOrder = {
        currentOrder: {
          _id: '1',
          number: 12345,
          name: 'Тестовый бургер',
          status: 'done',
          ingredients: [],
          createdAt: '2024-01-01',
          updatedAt: '2024-01-01'
        },
        orderNumber: 12345,
        isLoading: false,
        error: 'Какая-то ошибка'
      };
      
      const state = reducer(stateWithOrder, clearOrder());
      
      expect(state.currentOrder).toBeNull();
      expect(state.orderNumber).toBeNull();
      expect(state.error).toBeNull();
    });
  });
});
