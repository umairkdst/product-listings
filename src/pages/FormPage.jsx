import { useState } from "react";
import FormField from "../components/form/FormField";
import { validateUserForm } from "../utils/formValidation";
import "../css/pages/FormPage.css";

const INITIAL_FORM = {
  fullName: "",
  email: "",
  phone: "",
  password: "",
};

export default function FormPage() {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [successMessage, setSuccessMessage] = useState("");

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
    if (touched[name]) {
      const nextValues = { ...formData, [name]: value };
      const validationErrors = validateUserForm(nextValues);
      setErrors((current) => ({ ...current, [name]: validationErrors[name] || "" }));
    }
  };

  const handleBlur = (event) => {
    const { name } = event.target;
    const validationErrors = validateUserForm(formData);
    setTouched((current) => ({ ...current, [name]: true }));
    setErrors((current) => ({ ...current, [name]: validationErrors[name] || "" }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const validationErrors = validateUserForm(formData);
    setErrors(validationErrors);
    setTouched({
      fullName: true,
      email: true,
      phone: true,
      password: true,
    });

    if (Object.keys(validationErrors).length > 0) {
      setSuccessMessage("");
      return;
    }

    setSuccessMessage("Form submitted successfully.");
    setFormData(INITIAL_FORM);
  };

  const hasErrors = Object.values(errors).some(Boolean);
  const isFormValid = Object.keys(validateUserForm(formData)).length === 0;

  return (
    <section>
      <div className="form-page-wrap">
        <div className="form-page-panel">
          <form className="form-page-form" onSubmit={handleSubmit} noValidate>
            <FormField
              label="Full Name"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              onBlur={handleBlur}
              error={touched.fullName ? errors.fullName : ""}
            />

            <FormField
              label="Email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              onBlur={handleBlur}
              error={touched.email ? errors.email : ""}
            />

            <FormField
              label="Phone Number"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              onBlur={handleBlur}
              error={touched.phone ? errors.phone : ""}
            />

            <FormField
              label="Password"
              name="password"
              type="password"
              value={formData.password}
              onChange={handleChange}
              onBlur={handleBlur}
              error={touched.password ? errors.password : ""}
            />

            <button
              type="submit"
              disabled={!isFormValid}
              className={`form-submit-btn ${isFormValid ? "" : "is-disabled"}`}
            >
              Create Account
            </button>
          </form>
        </div>

        {hasErrors ? (
          <div className="form-error-summary">
            <div className="form-error-summary-title">Please fix these errors:</div>
            {Object.entries(errors)
              .filter(([, value]) => value)
              .map(([key, value]) => (
                <div key={key} className="form-error-summary-item">
                  {value}
                </div>
              ))}
          </div>
        ) : null}

        {successMessage ? <p className="form-success-message">{successMessage}</p> : null}
      </div>
    </section>
  );
}
