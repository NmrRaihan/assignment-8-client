interface FormFieldProps {
  id: string;
  name: string;
  label: string;
  type?: string;
  placeholder?: string;
  autoComplete?: string;
  defaultValue?: string;
  min?: string;
  error?: string;
}

export default function FormField({
  id,
  name,
  label,
  type = "text",
  placeholder,
  autoComplete,
  defaultValue,
  min,
  error,
}: FormFieldProps) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium">
        {label}
      </label>
      <input
        id={id}
        name={name}
        type={type}
        placeholder={placeholder}
        autoComplete={autoComplete}
        defaultValue={defaultValue}
        min={min}
        aria-invalid={error ? true : undefined}
        className={`input w-full ${error ? "input-error" : ""}`}
      />
      {error && <p className="mt-1.5 text-sm text-error">{error}</p>}
    </div>
  );
}