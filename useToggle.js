import { useReducer, useMemo, useCallback } from 'react';

/**
 * @typedef {Object} ToggleAction
 * @property {'SET_VALUE' | 'TOGGLE'} type - Тип действия
 * @property {any} [value] - Значение для установки (только для SET_VALUE)
 */

const DEFAULT_VALUES = [true, false];

const ACTION_TYPES = {
  SET_VALUE: 'SET_VALUE',
  TOGGLE: 'TOGGLE',
};

/**
 * Создает reducer для переключения между значениями
 * @param {readonly any[]} toggleValues - Массив значений для переключения
 * @returns {(state: any, action: ToggleAction) => any} Reducer функция
 */
const createToggleReducer = (toggleValues) => (state, action) => {
  switch (action.type) {
    case ACTION_TYPES.SET_VALUE:
      return action.value;
    
    case ACTION_TYPES.TOGGLE:
    default: {
      const currentIndex = toggleValues.indexOf(state);
      const nextIndex = (currentIndex + 1) % toggleValues.length;
      return toggleValues[nextIndex];
    }
  }
};

/**
 * Хук для переключения между значениями в массиве
 * @param {any[]} [values] - Массив значений для переключения (по умолчанию [true, false])
 * @returns {[any, (value?: any) => void]} - Текущее значение и функция переключения
 * 
 * @example
 * const [value, toggle] = useToggle(['blue', 'orange', 'cyan']);
 * toggle(); // Переключает на следующее значение
 * toggle('blue'); // Устанавливает конкретное значение
 */
export const useToggle = (values) => {
  // Мемоизируем массив значений, чтобы избежать пересоздания при каждом рендере
  const toggleValues = useMemo(
    () => values ?? DEFAULT_VALUES,
    [values]
  );

  // Мемоизируем reducer, чтобы не создавать его заново при каждом рендере
  const toggleReducer = useMemo(
    () => createToggleReducer(toggleValues),
    [toggleValues]
  );

  const initialState = toggleValues[0];
  const [value, dispatch] = useReducer(toggleReducer, initialState);

  // Мемоизируем функцию переключения для стабильности ссылки
  const toggle = useCallback(
    (newValue) => {
      if (newValue !== undefined) {
        dispatch({ type: ACTION_TYPES.SET_VALUE, value: newValue });
      } else {
        dispatch({ type: ACTION_TYPES.TOGGLE });
      }
    },
    []
  );

  return [value, toggle];
};
