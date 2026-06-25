import { useState } from "react";

const EMPTY = { name: "", email: "", membershipType: "Basic" };

const validate = (fields) => {
  const errors = {};
  if (!fields.name.trim()) errors.name = "Name is required";
  else if (fields.name.trim().length < 2) errors.name = "Name must be at least 2 characters";

  if (!fields.email.trim()) errors.email = "Email is required";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email)) errors.email = "Enter a valid email address";

  if (!fields.membershipType) errors.membershipType = "Select a plan";

  return errors;
};

const AddMemberForm = ({ onAdd }) => {
  const [fields, setFields] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [touched, setTouched] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFields(f => ({ ...f, [name]: value }));
    if (touched[name]) {
      const errs = validate({ ...fields, [name]: value });
      setErrors(e => ({ ...e, [name]: errs[name] }));
    }
  };

  const handleBlur = (e) => {
    const { name } = e.target;
    setTouched(t => ({ ...t, [name]: true }));
    const errs = validate(fields);
    setErrors(e => ({ ...e, [name]: errs[name] }));
  };

  const handleSubmit = () => {
    const allTouched = { name: true, email: true, membershipType: true };
    setTouched(allTouched);
    const errs = validate(fields);
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;

    setLoading(true);
    // Simulate async add
    setTimeout(() => {
      onAdd({
        id: Date.now(),
        name: fields.name.trim(),
        email: fields.email.trim().toLowerCase(),
        membershipType: fields.membershipType,
        status: "Active",
        joinDate: new Date().toISOString().split("T")[0],
      });
      setFields(EMPTY);
      setErrors({});
      setTouched({});
      setLoading(false);
    }, 600);
  };

  return (
    <div className="form-card">
      <div className="form-header">
        <div className="form-title">Add New Member</div>
      </div>
      <div className="form-body">
        <div className="form-group">
          <label className="form-label">Full Name</label>
          <input
            className={`form-input ${errors.name ? "error" : ""}`}
            name="name"
            value={fields.name}
            onChange={handleChange}
            onBlur={handleBlur}
            placeholder="e.g. Arjun Sharma"
          />
          {errors.name && <span className="form-error">⚠ {errors.name}</span>}
        </div>

        <div className="form-group">
          <label className="form-label">Email Address</label>
          <input
            className={`form-input ${errors.email ? "error" : ""}`}
            name="email"
            value={fields.email}
            onChange={handleChange}
            onBlur={handleBlur}
            placeholder="e.g. arjun@example.com"
          />
          {errors.email && <span className="form-error">⚠ {errors.email}</span>}
        </div>

        <div className="form-group">
          <label className="form-label">Membership Plan</label>
          <select
            className={`form-select ${errors.membershipType ? "error" : ""}`}
            name="membershipType"
            value={fields.membershipType}
            onChange={handleChange}
            onBlur={handleBlur}
          >
            <option value="Basic">Basic</option>
            <option value="Premium">Premium</option>
            <option value="VIP">VIP</option>
          </select>
          {errors.membershipType && <span className="form-error">⚠ {errors.membershipType}</span>}
        </div>

        <button
          className="btn-primary"
          onClick={handleSubmit}
          disabled={loading}
        >
          {loading ? "Adding..." : "+ Add Member"}
        </button>
      </div>
    </div>
  );
};

export default AddMemberForm;
