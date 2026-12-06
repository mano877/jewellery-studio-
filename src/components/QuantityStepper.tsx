import { Minus, Plus } from 'lucide-react';
import { MAX_QTY } from '../context/cartReducer';

interface Props {
  value: number;
  onChange: (qty: number) => void;
  label: string;
  size?: 'sm' | 'md';
  min?: number;
}

export function QuantityStepper({ value, onChange, label, size = 'md', min = 1 }: Props) {
  const box = size === 'sm' ? 'h-9 w-9' : 'h-12 w-12';
  return (
    <div className="inline-flex items-center border border-line bg-pearl" role="group" aria-label={label}>
      <button
        type="button"
        className={`${box} flex items-center justify-center transition-colors hover:text-gold-deep disabled:opacity-30`}
        onClick={() => onChange(value - 1)}
        disabled={value <= min}
        aria-label="Decrease quantity"
      >
        <Minus className="h-3.5 w-3.5" strokeWidth={1.5} />
      </button>
      <span className={`min-w-8 text-center text-[14px] tabular-nums`} aria-live="polite">
        {value}
      </span>
      <button
        type="button"
        className={`${box} flex items-center justify-center transition-colors hover:text-gold-deep disabled:opacity-30`}
        onClick={() => onChange(value + 1)}
        disabled={value >= MAX_QTY}
        aria-label="Increase quantity"
      >
        <Plus className="h-3.5 w-3.5" strokeWidth={1.5} />
      </button>
    </div>
  );
}
