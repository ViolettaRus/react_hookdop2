import { useToggle } from './useToggle';

/**
 * Пример использования хука с несколькими значениями (цвета)
 */
export const Demo = () => {
  const [value, toggle] = useToggle(['blue', 'orange', 'cyan', 'teal']);

  return (
    <button type="button" onClick={toggle}>
      {value}
    </button>
  );
};

/**
 * Пример использования хука с двумя значениями (темы)
 */
export const Demo2 = () => {
  const [value, toggle] = useToggle(['light', 'dark']);

  return (
    <div>
      <p>Current value: {value}</p>
      <button type="button" onClick={toggle}>
        Toggle
      </button>
      <button type="button" onClick={() => toggle('dark')}>
        Set to dark
      </button>
      <button type="button" onClick={() => toggle('light')}>
        Set to light
      </button>
    </div>
  );
};

/**
 * Пример использования хука с дефолтными значениями (true/false)
 */
export const Demo3 = () => {
  const [value, toggle] = useToggle();

  return (
    <div>
      <p>Current value: {String(value)}</p>
      <button type="button" onClick={toggle}>
        Toggle
      </button>
    </div>
  );
};


