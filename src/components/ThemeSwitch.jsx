import { useState } from 'react';

const themes = ['system', 'light', 'dark'];

export default function ThemeSwitch({ ui }) {
  const [theme, setTheme] = useState(document.documentElement.dataset.theme || 'system');

  function change(value) {
    setTheme(value);
    document.documentElement.dataset.theme = value;
    try {
      if (value === 'system') localStorage.removeItem('theme');
      else localStorage.setItem('theme', value);
    } catch {}
  }

  return (
    <fieldset className='theme-switch'>
      <legend className='sr-only'>{ui.theme}</legend>
      <span aria-hidden='true'>{ui.theme}</span>
      {themes.map((value) => (
        <label key={value}>
          <input type='radio' name='theme' value={value} checked={theme === value} onChange={() => change(value)} />
          {ui.themes[value]}
        </label>
      ))}
    </fieldset>
  );
}
