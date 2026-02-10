export default function Step2({ formData, setFormData, errors }) {
  return (
    <>
      <h5><i className="bi bi-tools"></i> Skills</h5>

      <div className="mb-3">
        <label>Your Skills</label>
        <textarea
          className={`form-control ${errors.skills && "is-invalid"}`}
          rows="4"
          value={formData.skills}
          onChange={(e) =>
            setFormData({ ...formData, skills: e.target.value })
          }
        />
        <div className="invalid-feedback">{errors.skills}</div>
      </div>
    </>
  );
}
