// ingredientsSlice.test.ts
import reducer, { fetchIngredients } from './ingredientsSlice';

describe('Тестирование ingredientsSlice', () => {
  const initialState = {
    ingredients: [],
    isLoading: false,
    error: null
  };

  it('должен устанавливать isLoading: true при pending', () => {
    const action = { type: fetchIngredients.pending.type };
    const state = reducer(initialState, action);
    expect(state.isLoading).toBe(true);
    expect(state.error).toBeNull();
  });

  it('должен сохранять ингредиенты и выключать загрузку при fulfilled', () => {
    const mockIngredients = [
      { 
        _id: '1', 
        name: 'Булка', 
        type: 'bun',
        proteins: 80,
        fat: 24,
        carbohydrates: 53,
        calories: 420,
        price: 1255,
        image: 'image.png',
        image_mobile: 'image-mobile.png',
        image_large: 'image-large.png'
      }
    ];
    const action = {
      type: fetchIngredients.fulfilled.type,
      payload: mockIngredients
    };
    const state = reducer(initialState, action);
    expect(state.isLoading).toBe(false);
    expect(state.ingredients).toEqual(mockIngredients);
  });

  it('должен записывать ошибку при rejected', () => {
    const action = {
      type: fetchIngredients.rejected.type,
      payload: 'Ошибка сервера'
    };
    const state = reducer(initialState, action);
    expect(state.isLoading).toBe(false);
    expect(state.error).toBe('Ошибка сервера');
  });
});
