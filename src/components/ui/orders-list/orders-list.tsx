import { FC } from 'react';
import styles from './orders-list.module.css';
import { OrdersListUIProps } from './type';
import { OrderCard } from '@components';

export const OrdersListUI: FC<OrdersListUIProps> = ({ orderByDate }) => {
  if (!orderByDate || orderByDate.length === 0) {
    return (
      <div className={`${styles.content} ${styles.empty}`}>
        <p className='text text_type_main-medium'>У вас пока нет заказов</p>
      </div>
    );
  }

  return (
    <div className={`${styles.content}`}>
      {orderByDate.map((order) => (
        <OrderCard order={order} key={order._id} />
      ))}
    </div>
  );
};
