import { rootReducer } from './store';

test('rootReducer должен инициализироваться со всеми редьюсерами', () => {
  const state = rootReducer(undefined, { type: 'unknown' });
  
  expect(state).toHaveProperty('ingredients');
  expect(state).toHaveProperty('constructor');
  expect(state).toHaveProperty('feed');
  expect(state).toHaveProperty('order');
  expect(state).toHaveProperty('user');
  expect(state).toHaveProperty('userOrders');
});
