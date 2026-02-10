import { useState } from 'react'
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap-icons/font/bootstrap-icons.css'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import ReactDOM from 'react-dom/client'
import Step1 from "./components/Step1";
import Step2 from "./components/Step2";
import Step3 from "./components/Step3";

import './App.css'

function App() {
  const [step, setStep] = useState(1);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    skills: "",
  });

  const [errors, setErrors] = useState({});

  const validateStep = () => {
    let newErrors = {};

    if (step === 1) {
      if (!formData.name) newErrors.name = "Name is required";
      if (!formData.email) newErrors.email = "Email is required";
    }

    if (step === 2) {
      if (!formData.skills) newErrors.skills = "Skills are required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const nextStep = () => {
    if (validateStep()) setStep(step + 1);
  };

  const prevStep = () => setStep(step - 1);

  return (
    <div className="container mt-5">
      <div className="card shadow-lg p-4">
        <h3 className="text-center mb-4">
          <i className="bi bi-person-workspace"></i> Job Application Wizard
        </h3>

        {step === 1 && (
          <Step1 formData={formData} setFormData={setFormData} errors={errors} />
        )}
        {step === 2 && (
          <Step2 formData={formData} setFormData={setFormData} errors={errors} />
        )}
        {step === 3 && <Step3 formData={formData} />}

        <div className="d-flex justify-content-between mt-4">
          {step > 1 && (
            <button className="btn btn-secondary" onClick={prevStep}>
              <i className="bi bi-arrow-left"></i> Back
            </button>
          )}

          {step < 3 && (
            <button className="btn btn-primary ms-auto" onClick={nextStep}>
              Next <i className="bi bi-arrow-right"></i>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
export default App
