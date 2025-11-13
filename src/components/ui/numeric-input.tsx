'use client';

import React, { useState, forwardRef, useEffect } from 'react';
import { Input } from './input';

interface NumericInputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'onChange' | 'value'> {
  value: number;
  onChange: (value: number) => void;
  format: 'currency' | 'weight';
}

const formatCurrency = (value: number): string => {
  const options = {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  };
  return new Intl.NumberFormat('pt-BR', options).format(value / 100);
};

const formatWeight = (value: number): string => {
    return value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
};


const NumericInput = forwardRef<HTMLInputElement, NumericInputProps>(
  ({ value, onChange, format, ...props }, ref) => {
    const [displayValue, setDisplayValue] = useState('');

    useEffect(() => {
        if (value === 0) {
            if (format === 'currency') setDisplayValue('0,00');
            else setDisplayValue('0');
        } else {
             if (format === 'currency') setDisplayValue(formatCurrency(value));
             else setDisplayValue(formatWeight(value));
        }
    }, [value, format]);


    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      let inputValue = e.target.value;

      // Allow only numbers
      const numericValue = inputValue.replace(/\D/g, '');
      const num = parseInt(numericValue, 10) || 0;
      
      onChange(num);
    };

    const getPrefix = () => {
        if (format === 'currency') return 'R$ ';
        return '';
    }

    const getSuffix = () => {
        if (format === 'weight') return ' kg';
        return '';
    }

    return (
      <div className="relative">
        {getPrefix() && <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">{getPrefix()}</span>}
        <Input
            {...props}
            ref={ref}
            value={displayValue}
            onChange={handleChange}
            className={getPrefix() ? 'pl-9' : ''}
            />
        {getSuffix() && <span className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground">{getSuffix()}</span>}
      </div>
    );
  }
);

NumericInput.displayName = 'NumericInput';

export { NumericInput };