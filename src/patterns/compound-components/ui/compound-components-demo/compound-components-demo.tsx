import { useState } from 'react';

import { COUNTRIES } from '../../model';
import { Select } from '../select';

import './compound-components-demo.scss';

export const CompoundComponentsDemo = () => {
  const [country, setCountry] = useState<string>('by');
  const selectedCountry = COUNTRIES.find(({ code }) => code === country);

  return (
    <Select value={country} onValueChange={setCountry}>
      <Select.Trigger aria-label={`Страна: ${selectedCountry?.title}`}>
        {selectedCountry?.title}
      </Select.Trigger>
      <Select.List aria-label="Страна">
        {/* Между частями можно вставить любую разметку */}
        <p className="compound-components-demo__caption" role="presentation">
          Страна доставки
        </p>
        {COUNTRIES.map(({ code, title }) => (
          <Select.Option key={code} value={code}>
            {title}
          </Select.Option>
        ))}
      </Select.List>
    </Select>
  );
};
