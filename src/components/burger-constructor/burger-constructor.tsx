import { FC, useMemo, useCallback } from 'react';
import { useAppDispatch, useSelector } from '../../services/store';
import { useNavigate, useLocation } from 'react-router-dom';
import { TConstructorIngredient } from '@utils-types';
import { BurgerConstructorUI } from '@ui';
import { createOrder, clearOrder } from '../../services/slices/orderSlice';
import { clearIngredients } from '../../services/slices/constructorSlice';

export const BurgerConstructor: FC = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  const { bun, ingredients = [] } = useSelector((state) => state.constructor);
  const { isLoading: orderRequest, currentOrder: orderModalData } = useSelector(
    (state) => state.order
  );
  const user = useSelector((state) => state.user.user);

  const constructorItems = useMemo(
    () => ({ bun, ingredients }),
    [bun, ingredients]
  );

  const handleOrderClick = useCallback(() => {
    if (!user) {
      navigate('/login', { state: { from: location } });
      return;
    }

    if (!bun) {
      alert('Выберите булку!');
      return;
    }

    if (ingredients.length === 0) {
      alert('Добавьте начинку!');
      return;
    }

    if (orderRequest) return;

    const ingredientIds = [
      bun._id,
      ...ingredients.map((ing: TConstructorIngredient) => ing._id),
      bun._id
    ];

    dispatch(createOrder(ingredientIds))
      .unwrap()
      .then(() => dispatch(clearIngredients()))
      .catch(console.error);
  }, [user, bun, ingredients, orderRequest, dispatch, navigate, location]);

  const handleCloseModal = useCallback(() => {
    dispatch(clearOrder());
  }, [dispatch]);

  const price = useMemo(() => {
    const bunPrice = bun ? bun.price * 2 : 0;
    const ingredientsPrice = ingredients.reduce(
      (sum: number, item: TConstructorIngredient) => sum + (item?.price || 0),
      0
    );
    return bunPrice + ingredientsPrice;
  }, [bun, ingredients]);

  return (
    <BurgerConstructorUI
      price={price}
      orderRequest={orderRequest}
      constructorItems={constructorItems}
      orderModalData={orderModalData}
      onOrderClick={handleOrderClick}
      closeOrderModal={handleCloseModal}
    />
  );
};
