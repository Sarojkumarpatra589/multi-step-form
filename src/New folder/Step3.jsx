export default function Step3({ formData }) {
  return (
    <>
      <h5><i className="bi bi-check-circle"></i> Review Details</h5>

      <ul className="list-group">
        <li className="list-group-item">
          <strong>Name:</strong> {formData.name}
        </li>
        <li className="list-group-item">
          <strong>Email:</strong> {formData.email}
        </li>
        <li className="list-group-item">
          <strong>Skills:</strong> {formData.skills}
        </li>
      </ul>

      <div className="alert alert-success mt-4 text-center">
        <i className="bi bi-trophy"></i> Application Ready to Submit!
      </div>
    </>
  );
}
