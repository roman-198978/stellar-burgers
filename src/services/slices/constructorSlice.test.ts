import { burgerReducer, addBun, addIngredient, removeIngredient, moveIngredient, clearIngredients } from './constructorSlice';
import { TConstructorIngredient } from '@utils-types';

describe('Тестирование constructorSlice', () => {
  const mockBun: TConstructorIngredient = {
    id: 'bun-1',
    _id: 'bun-1',
    name: 'Краторная булка',
    type: 'bun',
    price: 1255,
    image: 'image-url',
    image_mobile: 'image-mobile-url',
    image_large: 'image-large-url',
    proteins: 80,
    fat: 24,
    carbohydrates: 53,
    calories: 420
  };

  const mockIngredient: TConstructorIngredient = {
    id: 'main-1',
    _id: 'main-1',
    name: 'Биокотлета',
    type: 'main',
    price: 250,
    image: 'image-url',
    image_mobile: 'image-mobile-url',
    image_large: 'image-large-url',
    proteins: 40,
    fat: 20,
    carbohydrates: 30,
    calories: 200
  };

  const initialState = {
    bun: null,
    ingredients: []
  };

  it('должен возвращать начальное состояние', () => {
    expect(burgerReducer(undefined, { type: 'unknown' })).toEqual(initialState);
  });

  it('должен добавлять булку через addBun', () => {
    const state = burgerReducer(initialState, addBun(mockBun));
    expect(state.bun).toEqual(mockBun);
    expect(state.ingredients).toHaveLength(0);
  });

  it('должен добавлять ингредиент через addIngredient', () => {
    const state = burgerReducer(initialState, addIngredient(mockIngredient));
    expect(state.bun).toBeNull();
    expect(state.ingredients).toHaveLength(1);
    expect(state.ingredients[0]).toEqual(mockIngredient);
  });

  it('должен удалять ингредиент по id через removeIngredient', () => {
    const stateWithIngredients = {
      bun: null,
      ingredients: [
        { ...mockIngredient, id: '1' },
        { ...mockIngredient, id: '2' },
        { ...mockIngredient, id: '3' }
      ] as TConstructorIngredient[]
    };

    const state = burgerReducer(stateWithIngredients, removeIngredient('2'));
    expect(state.ingredients).toHaveLength(2);
    expect(state.ingredients[0].id).toBe('1');
    expect(state.ingredients[1].id).toBe('3');
  });

  it('должен перемещать ингредиенты через moveIngredient', () => {
    const stateWithIngredients = {
      bun: null,
      ingredients: [
        { ...mockIngredient, id: '1', name: 'Первый' },
        { ...mockIngredient, id: '2', name: 'Второй' },
        { ...mockIngredient, id: '3', name: 'Третий' }
      ] as TConstructorIngredient[]
    };

    
    const state = burgerReducer(
      stateWithIngredients, 
      moveIngredient({ fromIndex: 1, toIndex: 0 })
    );

    expect(state.ingredients[0].name).toBe('Второй');
    expect(state.ingredients[1].name).toBe('Первый');
    expect(state.ingredients[2].name).toBe('Третий');
  });

  it('должен очищать конструктор через clearIngredients', () => {
    const stateWithData = {
      bun: mockBun,
      ingredients: [mockIngredient]
    };

    const state = burgerReducer(stateWithData, clearIngredients());
    expect(state).toEqual(initialState);
    expect(state.bun).toBeNull();
    expect(state.ingredients).toHaveLength(0);
  });

});
