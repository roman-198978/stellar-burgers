import feedReducer, { fetchFeeds } from './feedSlice';

describe('Тестирование feedSlice', () => {
  const initialState = {
    orders: [],
    total: 0,
    totalToday: 0,
    isLoading: false,
    error: null
  };

  it('должен устанавливать isLoading в true при начале загрузки', () => {
    const action = { type: fetchFeeds.pending.type };
    const state = feedReducer(initialState, action);
    expect(state.isLoading).toBe(true);
  });

  it('должен загружать данные и убирать isLoading при успешной загрузке', () => {
    const mockResponse = {
      success: true,
      orders: [{ _id: '1', number: 12345 }],
      total: 100,
      totalToday: 10
    };
    const action = {
      type: fetchFeeds.fulfilled.type,
      payload: mockResponse
    };
    const state = feedReducer({ ...initialState, isLoading: true }, action);
    expect(state.isLoading).toBe(false);
    expect(state.orders).toEqual(mockResponse.orders);
  });
});
