const METHODS = [
  { label: 'MoMo', value: 'momo' },
  { label: 'ZaloPay', value: 'zalopay' },
  { label: 'Thẻ', value: 'card' },
  { label: 'COD', value: 'cod' },
];

export function PaymentMethodToggle({
  value,
  onChange,
}: {
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <div className="grid grid-cols-2 gap-2 md:grid-cols-4">
      {METHODS.map((method) => {
        const isActive = method.value === value;
        return (
          <button
            type="button"
            key={method.value}
            onClick={() => onChange(method.value)}
            className={`rounded-2xl border px-4 py-2 text-sm ${
              isActive
                ? 'border-blush-400 bg-blush-100 text-blush-600'
                : 'border-blush-100 bg-white text-cocoa/70'
            }`}
          >
            {method.label}
          </button>
        );
      })}
    </div>
  );
}

