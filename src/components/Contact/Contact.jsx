import React, { useRef, useState } from "react";
import emailjs from "emailjs-com";

export default function Contact() {
  const form = useRef();
  // "idle" | "sending" | "sent" | "error"
  const [status, setStatus] = useState("idle");

  const handleSubmit = (event) => {
    event.preventDefault();
    setStatus("sending");
    emailjs
      .sendForm("service_qtdfrdc", "template_cjfz4q9", form.current, "X4Mi8L9q9HTYDrE3U")
      .then(() => {
        form.current.reset();
        setStatus("sent");
      })
      .catch(() => setStatus("error"));
  };

  return (
    <section id="contact" className="section wrap columns">
      <div>
        <h2>Contact</h2>
        <p className="lead">
          Got opportunities, ideas or questions? Send them my way.
        </p>
      </div>
      <form ref={form} onSubmit={handleSubmit}>
        <label>
          Name
          <input type="text" name="user_name" autoComplete="name" required />
        </label>
        <label>
          Email
          <input type="email" name="user_email" autoComplete="email" required />
        </label>
        <label>
          Message
          <textarea name="message" rows="5" required />
        </label>
        <button className="button" type="submit" disabled={status === "sending"}>
          {status === "sending" ? "Sending..." : "Send it my way"}
        </button>
        <p role="status">
          {status === "sent" && "Sent. Thanks for the message."}
          {status === "error" && (
            <>
              The email service is temporarily unavailable. Please email me at{" "}
              <a href="mailto:firdegjepali@gmail.com">firdegjepali@gmail.com</a>.
            </>
          )}
        </p>
      </form>
    </section>
  );
}
