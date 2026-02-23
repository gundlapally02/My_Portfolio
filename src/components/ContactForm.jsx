import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import Toast from "./Toast.jsx";
import { motion } from "framer-motion";

export default function ContactForm() {
  const form = useRef();

  const [errors, setErrors] = useState({});
  const [toast, setToast] = useState(null);
  const [isSending, setIsSending] = useState(false); // ⬅ NEW STATE

  const showToast = (message, type) => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 2500);
  };

  const validateForm = () => {
    const formData = new FormData(form.current);
    const newErrors = {};

    const name = formData.get("from_name")?.trim();
    const email = formData.get("from_email")?.trim();
    const message = formData.get("message")?.trim();

    if (name.length < 3) newErrors.name = "Name must be at least 3 characters.";
    if (!email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/))
      newErrors.email = "Enter a valid email address.";
    if (message.length < 10)
      newErrors.message = "Message must be at least 10 characters.";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const sendMessage = (e) => {
    e.preventDefault();

    if (!validateForm()) {
      showToast("Please fix the errors before submitting.", "error");
      return;
    }

    setIsSending(true); // ENABLE LOADER

    emailjs
      .sendForm(
        "service_weaxltt",
        "template_2eqqcfh",
        form.current,
        "ghB-pWHdXvbkxKseL")
      .then(
        () => {
          showToast("Message Sent Successfully!", "success");
          form.current.reset();
          setErrors({});
          setIsSending(false); // DISABLE LOADER
        },
        () => {
          showToast("Failed to send message.", "error");
          setIsSending(false); // DISABLE LOADER EVEN ON ERROR
        }
      );
  };

  return (
    <>
      {toast && <Toast message={toast.message} type={toast.type} />}

      <form ref={form} onSubmit={sendMessage} className="grid gap-6">

        {/* NAME FIELD */}
        <motion.div animate={errors.name ? { x: [-5, 5, -5, 5, 0] } : {}}>
          <input
            type="text"
            name="from_name"
            placeholder="Your Name"
            className={`bg-neutral-900 border p-4 rounded-xl w-full 
              ${errors.name ? "border-red-500" : "border-neutral-700"} text-white`}
          />
          {errors.name && <p className="text-red-500 text-sm">{errors.name}</p>}
        </motion.div>

        {/* EMAIL FIELD */}
        <motion.div animate={errors.email ? { x: [-5, 5, -5, 5, 0] } : {}}>
          <input
            type="email"
            name="from_email"
            placeholder="Your Email"
            className={`bg-neutral-900 border p-4 rounded-xl w-full 
              ${errors.email ? "border-red-500" : "border-neutral-700"} text-white`}
          />
          {errors.email && <p className="text-red-500 text-sm">{errors.email}</p>}
        </motion.div>

        {/* MESSAGE FIELD */}
        <motion.div animate={errors.message ? { x: [-5, 5, -5, 5, 0] } : {}}>
          <textarea
            name="message"
            rows="5"
            placeholder="Your Message"
            className={`bg-neutral-900 border p-4 rounded-xl w-full 
              ${errors.message ? "border-red-500" : "border-neutral-700"} text-white`}
          ></textarea>
          {errors.message && (
            <p className="text-red-500 text-sm">{errors.message}</p>
          )}
        </motion.div>

        <input type="hidden" name="to_email" value="gundlapally45@gmail.com" />

        {/* SUBMIT BUTTON WITH LOADER */}
        <button
          type="submit"
          disabled={isSending}
          className={`py-4 rounded-xl text-lg transition shadow-lg flex justify-center items-center gap-3
            ${
              isSending
                ? "bg-purple-400 cursor-not-allowed"
                : "bg-purple-600 hover:bg-purple-700"
            }
          `}
        >
          {isSending ? (
            <>
              <div className="w-5 h-5 border-4 border-white border-t-transparent rounded-full animate-spin"></div>
              Sending...
            </>
          ) : (
            "Send Message"
          )}
        </button>
      </form>
    </>
  );
}
