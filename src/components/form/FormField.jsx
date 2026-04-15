import "../../css/components/form/FormField.css";

export default function FormField({
  label,
  name,
  type = "text",
  value,
  onChange,
  onBlur,
  error,
}) {
  return (
    <label className="form-field">
      <span className="form-field-label">{label}</span>
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        onBlur={onBlur}
        className={`form-field-input ${error ? "is-error" : ""}`}
      />
      {error ? <small className="form-field-error">{error}</small> : null}
    </label>
  );
}
