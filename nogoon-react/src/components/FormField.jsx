// Form-ийн талбар (label + control)
export function FormField({ label, size = 6, children }) {
  return (
    <div className={`column is-${size}`}>
      <div className="field">
        <label className="label">{label}</label>
        <div className="control">{children}</div>
      </div>
    </div>
  );
}

// <select>: items = [{ value, label }]
export function SelectBox({ items, ...props }) {
  return (
    <div className="select is-fullwidth">
      <select {...props}>
        {items.map((i) => (
          <option key={i.value} value={i.value}>
            {i.label}
          </option>
        ))}
      </select>
    </div>
  );
}
