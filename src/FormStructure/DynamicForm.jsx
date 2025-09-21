import React, { useState } from "react";
import { formJsStructure } from "./formJsStructure";

const DynamicForm = () => {
  const [formData, setFormData] = useState({});

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form Submitted:", formData);
    alert("Form Submitted! Check console.");
  };

  const renderField = (field) => {
    switch (field.type) {
      case "text":
      case "email":
      case "password":
      case "date":
      case "tel":
        return (
          <input
            type={field.type}
            name={field.name}
            required={field.required}
            minLength={field.validation?.minLength}
            maxLength={field.validation?.maxLength}
            pattern={field.validation?.pattern}
            onChange={(e) => handleChange(e, field)}
          />
        );
      case "textarea":
        return (
          <textarea
            name={field.name}
            required={field.required}
            onChange={(e) => handleChange(e, field)}
          />
        );
      case "select":
        return (
          <select
            name={field.name}
            required={field.required}
            onChange={(e) => handleChange(e, field)}
          >
            <option value="">-- Select --</option>
            {field.options.map((opt, i) => (
              <option key={i} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        );
      case "checkbox":
        return (
          <input
            type="checkbox"
            name={field.name}
            onChange={(e) => handleChange(e, field)}
          />
        );
      default:
        return null;
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>{formJsStructure.title}</h2>

      {formJsStructure.sections.map((section, idx) => (
        <fieldset key={idx} style={{ marginBottom: "20px" }}>
          <legend>
            <strong>{section.name}</strong>
          </legend>

          {section.fields.map((field, i) => (
            <div key={i} style={{ marginBottom: "12px" }}>
              <label style={{ display: "block", marginBottom: "6px" }}>
                {field.label} {field.required && "*"}
              </label>
              {renderField(field)}
              {field.validation?.message && (
                <small style={{ color: "gray" }}>
                  {field.validation.message}
                </small>
              )}
            </div>
          ))}
        </fieldset>
      ))}

      <button type="submit">Submit</button>
    </form>
  );
};

export default DynamicForm;
