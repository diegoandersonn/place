const languages = { pt: 'pt', en: 'en' };

export default function LanguageSwitch({ ui, lang, onChange }) {
  return (
    <fieldset className='theme-switch'>
      <legend className='sr-only'>{ui.language}</legend>
      <span aria-hidden='true'>{ui.language}</span>
      {Object.entries(languages).map(([value, label]) => (
        <label key={value}>
          <input type='radio' name='lang' value={value} checked={lang === value} onChange={() => onChange(value)} />
          {label}
        </label>
      ))}
    </fieldset>
  );
}
