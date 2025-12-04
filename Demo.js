import { useToggle } from './useToggle';

function Demo() {
  const [value, toggle] = useToggle(['blue', 'orange', 'cyan', 'teal']);

  return (
    <button onClick={() => toggle()}>
      {value}
    </button>
  );
}

// Еще примеры использования

function Demo2() {
  const [value, toggle] = useToggle(['light', 'dark']);

  return (
    <div>
      <p>Current value: {value}</p>
      <button onClick={() => toggle()}>Toggle</button>
      <button onClick={() => toggle('dark')}>Set to dark</button>
      <button onClick={() => toggle('light')}>Set to light</button>
    </div>
  );
}

// Пример с дефолтными значениями (true/false)
function Demo3() {
  const [value, toggle] = useToggle();

  return (
    <div>
      <p>Current value: {String(value)}</p>
      <button onClick={() => toggle()}>Toggle</button>
    </div>
  );
}

export { Demo, Demo2, Demo3 };

