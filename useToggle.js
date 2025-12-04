import { useReducer } from 'react';

/**
 * Хук для переключения между значениями в массиве
 * @param {Array} values - Массив значений для переключения (по умолчанию [true, false])
 * @returns {[any, Function]} - Текущее значение и функция переключения
 */
export function useToggle(values) {
  // Если значения не переданы, используем [true, false] по умолчанию
  const toggleValues = values || [true, false];

  // Начальное значение - первый элемент массива
  const initialState = toggleValues[0];

  // Reducer для управления состоянием
  function toggleReducer(state, action) {
    // Если передан конкретное значение, устанавливаем его
    if (action.type === 'SET_VALUE') {
      return action.value;
    }
    
    // Иначе переключаем на следующее значение
    const currentIndex = toggleValues.indexOf(state);
    const nextIndex = (currentIndex + 1) % toggleValues.length;
    return toggleValues[nextIndex];
  }

  const [value, dispatch] = useReducer(toggleReducer, initialState);

  // Функция переключения
  function toggle(newValue) {
    if (newValue !== undefined) {
      // Если передано конкретное значение, устанавливаем его
      dispatch({ type: 'SET_VALUE', value: newValue });
    } else {
      // Иначе переключаем на следующее значение
      dispatch({ type: 'TOGGLE' });
    }
  }

  return [value, toggle];
}

