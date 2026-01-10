import { FC, memo, useCallback } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAppDispatch } from '../../services/store';
import { BurgerIngredientUI } from '@ui';
import { TBurgerIngredientProps } from './type';
import { TConstructorIngredient } from '../../utils/types';
import { addBun, addIngredient } from '../../services/slices/constructorSlice';

export const BurgerIngredient: FC<TBurgerIngredientProps> = memo(
  ({ ingredient, count }) => {
    const location = useLocation();
    const navigate = useNavigate();
    const dispatch = useAppDispatch();

    const handleClick = useCallback(() => {
      navigate(`/ingredients/${ingredient._id}`, {
        state: { background: location }
      });
    }, [navigate, ingredient._id, location]);

    const handleAdd = useCallback(() => {
      const constructorIngredient: TConstructorIngredient = {
        ...ingredient,
        id: `${ingredient._id}-${Date.now()}-${Math.random().toString(36).slice(2)}`
      };

      dispatch(
        ingredient.type === 'bun'
          ? addBun(constructorIngredient)
          : addIngredient(constructorIngredient)
      );
    }, [dispatch, ingredient]);

    return (
      <BurgerIngredientUI
        ingredient={ingredient}
        count={count}
        locationState={{ background: location }}
        handleAdd={handleAdd}
        onClick={handleClick}
      />
    );
  }
);
