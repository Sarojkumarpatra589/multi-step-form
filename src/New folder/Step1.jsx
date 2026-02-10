export default function Step1({ formData, setFormData, errors }) {
  return (
    <>
      <h5><i className="bi bi-person"></i> Personal Information</h5>

      <div className="mb-3">
        <label>Name</label>
        <input
          className={`form-control ${errors.name && "is-invalid"}`}
          value={formData.name}
          onChange={(e) =>
            setFormData({ ...formData, name: e.target.value })
          }
        />
        <div className="invalid-feedback">{errors.name}</div>
      </div>

      <div className="mb-3">
        <label>Email</label>
        <input
          className={`form-control ${errors.email && "is-invalid"}`}
          value={formData.email}
          onChange={(e) =>
            setFormData({ ...formData, email: e.target.value })
          }
        />
        <div className="invalid-feedback">{errors.email}</div>
      </div>
    </>
  );
}
