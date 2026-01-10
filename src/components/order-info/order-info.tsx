import { FC, useMemo, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useAppDispatch, useSelector } from '../../services/store';
import { Preloader } from '../ui/preloader';
import { OrderInfoUI } from '../ui/order-info';
import { getOrderByNumber } from '../../services/slices/orderSlice';
import { TIngredient } from '@utils-types';

interface IIngredientWithCount extends TIngredient {
  count: number;
}

export const OrderInfo: FC = () => {
  const { number } = useParams<{ number: string }>();
  const dispatch = useAppDispatch();

  const { currentOrder, isLoading } = useSelector((state) => state.order);
  const { ingredients = [] } = useSelector((state) => state.ingredients);

  useEffect(() => {
    if (number) {
      const orderNumber = parseInt(number, 10);
      if (!isNaN(orderNumber)) {
        dispatch(getOrderByNumber(orderNumber));
      }
    }
  }, [dispatch, number]);

  const orderInfo = useMemo(() => {
    if (!currentOrder || !ingredients.length) return null;

    const date = new Date(currentOrder.createdAt);

    const ingredientsInfo = currentOrder.ingredients.reduce(
      (acc: Record<string, IIngredientWithCount>, item) => {
        if (!acc[item]) {
          const ingredient = ingredients.find((ing) => ing._id === item);
          if (ingredient) {
            acc[item] = { ...ingredient, count: 1 };
          }
        } else {
          acc[item].count++;
        }
        return acc;
      },
      {}
    );

    const total = Object.values(ingredientsInfo).reduce(
      (acc, item) => acc + item.price * item.count,
      0
    );

    return {
      ...currentOrder,
      ingredientsInfo,
      date,
      total
    };
  }, [currentOrder, ingredients]);

  if (isLoading) {
    return <Preloader />;
  }

  if (!orderInfo) {
    return <div className='text text_type_main-default'>Заказ не найден</div>;
  }

  return <OrderInfoUI orderInfo={orderInfo} />;
};
