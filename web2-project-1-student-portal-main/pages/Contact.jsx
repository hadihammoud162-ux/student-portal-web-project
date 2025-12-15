import { useState } from "react";

function Contact() {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault(); // prevent page reload

    if (!name || !message) {
      alert("Please fill out all fields.");
      return;
    }

    alert("Your message has been submitted!");

    // clear form fields
    setName("");
    setMessage("");
  };

  return (
    <div>
      <h2>Contact Us</h2>

      <p className="mt-3">
        Email: support@studentportal.com  
        <br />
        Phone: +961 70780335
      </p>

      <form className="mt-4" onSubmit={handleSubmit}>
        <div className="mb-3">
          <label>Your Name</label>
          <input
            type="text"
            className="form-control"
            placeholder="Enter name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>

        <div className="mb-3">
          <label>Your Message</label>
          <textarea
            className="form-control"
            placeholder="Enter message"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          ></textarea>
        </div>

        <button type="submit" className="btn btn-primary">
          Submit
        </button>
      </form>
    </div>
  );
}

export default Contact;
