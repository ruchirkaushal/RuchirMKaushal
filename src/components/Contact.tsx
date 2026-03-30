import { useState, useRef, FormEvent } from "react";
import { MdArrowOutward, MdCopyright } from "react-icons/md";
import emailjs from "@emailjs/browser";
import "./styles/Contact.css";

const Contact = () => {
  const formRef = useRef<HTMLFormElement>(null);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!formRef.current) return;
    setLoading(true);
    setStatus("idle");

    try {
      await emailjs.sendForm(
        "service_emndypd",
        "template_nz9w0la",
        formRef.current,
        "a6URsUhdcB1SZSHh8"
      );
      setStatus("success");
      formRef.current.reset();
      setTimeout(() => setStatus("idle"), 5000);
    } catch (error) {
      console.error("EmailJS Error:", error);
      setStatus("error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="contact-section section-container" id="contact">
      <div className="contact-container">
        <h3>Contact</h3>

        <div className="contact-layout">
          <div className="contact-form-wrapper">
            <h2>Send me a message</h2>
            <form ref={formRef} onSubmit={handleSubmit} className="contact-form">
              <div className="form-group">
                <label>Name</label>
                <input type="text" name="from_name" required placeholder="Your Name" />
              </div>
              <div className="form-group">
                <label>Email</label>
                <input type="email" name="from_email" required placeholder="Your Email address" />
              </div>
              <div className="form-group">
                <label>Subject</label>
                <input type="text" name="subject" required placeholder="Subject of your message" />
              </div>
              <div className="form-group">
                <label>Message</label>
                <textarea name="message" required placeholder="Your Message" rows={5}></textarea>
              </div>
              <button type="submit" disabled={loading} className="submit-btn" data-cursor="disable">
                {loading ? "Sending..." : "Send Message"}
              </button>
              {status === "success" && <p className="success-msg">Message sent successfully! ✅</p>}
              {status === "error" && <p className="error-msg">Something went wrong. Please try again. ❌</p>}
            </form>
          </div>

          <div className="contact-flex">
            <div className="contact-box">
              <h4>Connect</h4>
              <p>
                <a href="https://www.linkedin.com/in/ruchir-m-kaushal/" target="_blank" rel="noreferrer" data-cursor="disable">
                  LinkedIn — ruchir-m-kaushal
                </a>
              </p>
              <h4>Education</h4>
              <p>Bachelor of Computer Applications, IMS Ghaziabad — 2023–2026</p>
              <p>CBSE Board, Parevartan School — Passed in 2023</p>
            </div>
            <div className="contact-box">
              <h4>Social</h4>
              <a href="https://github.com/ruchirkaushal" target="_blank" rel="noreferrer" data-cursor="disable" className="contact-social">
                GitHub <MdArrowOutward />
              </a>
              <a href="https://www.linkedin.com/in/ruchir-m-kaushal/" target="_blank" rel="noreferrer" data-cursor="disable" className="contact-social">
                LinkedIn <MdArrowOutward />
              </a>
              <a href="https://www.instagram.com/rvchiir/" target="_blank" rel="noreferrer" data-cursor="disable" className="contact-social">
                Instagram <MdArrowOutward />
              </a>
              <a href="mailto:kaushalruchir6@gmail.com" data-cursor="disable" className="contact-social">
                Email <MdArrowOutward />
              </a>
            </div>
            <div className="contact-box">
              <h2>
                Designed and Developed <br /> by <span>Ruchir M Kaushal</span>
              </h2>
              <h5>
                <MdCopyright /> 2026
              </h5>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;