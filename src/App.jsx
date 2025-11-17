import { useState } from "react";
import "./App.css";

function App() {
  // Step 1: Set up state
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    feedback: ""
  });

  // Single handleChange function
  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData({
      ...formData,
      [name]: value
    });
  };

  return (
    <div className="container">
      <h1>User Feedback Form</h1>

      {/* Step 2: Build the Form UI */}
      <form className="feedback-form">
        <input
          type="text"
          name="name"
          placeholder="Enter your name"
          value={formData.name}
          onChange={handleChange}
        />

        <input
          type="email"
          name="email"
          placeholder="Enter your email"
          value={formData.email}
          onChange={handleChange}
        />

        <textarea
          name="feedback"
          placeholder="Enter your feedback"
          maxLength={200}
          rows="5"
          value={formData.feedback}
          onChange={handleChange}
        ></textarea>

        {/* Optional Character Counter */}
        <p className="char-count">
          {formData.feedback.length} / 200 characters
        </p>

        {/* Disable Submit if any field is empty */}
        <button type="submit" disabled={
          !formData.name || !formData.email || !formData.feedback
        }>
          Submit
        </button>
      </form>

      {/* Step 3: Real-Time Preview */}
      <div className="preview">
        <h2>Real-Time Feedback Preview</h2>
        <p><strong>Name:</strong> {formData.name}</p>
        <p><strong>Email:</strong> {formData.email}</p>
        <p><strong>Feedback:</strong> {formData.feedback}</p>
      </div>
    </div>
  );
}

export default App;