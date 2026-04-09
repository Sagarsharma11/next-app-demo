export type FieldConfig = {
  name: string;
  label: string;
  type: "text" | "number" | "email" | "tel";
  required?: boolean;
  minLength?: number;
  maxLength?: number;
  min?: number;
  max?: number;
  placeholder?: string;
};

export type FormFieldProps = {
  config: FieldConfig;
  value: string;
  error?: string;
  onChange: (name: string, value: string) => void;
};

export function FormField({ config, value, error, onChange }: FormFieldProps) {
  const { name, label, type, required, placeholder } = config;

  return (
    <div className="flex flex-col gap-1 mb-4">
      <label htmlFor={name} className="text-sm font-medium text-gray-700">
        {label}
        {required && <span className="text-red-500 ml-1">*</span>}
      </label>

      <input
        id={name}
        name={name}
        type={type}
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(name, e.target.value)}
        className={`border rounded-md px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-400
          ${error ? "border-red-500" : "border-gray-300"}`}
      />

      {error && (
        <p className="text-xs text-red-500">{error}</p>
      )}
    </div>
  );
}