import React from "react";

const CONTACT_EMAIL = "shakil.skl.contact@gmail.com";

const Contact: React.FC = () => {
  // No backend here: open the visitor's mail app with the message filled in.
  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const subject = encodeURIComponent("Message from your portfolio");
    const body = encodeURIComponent(
      `${data.get("message")}\n\nReply to: ${data.get("email")}`
    );
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
  };

  return (
    <section
      id="contact"
      className="w-full py-[150px] theme-transition bg-[#191919]"
    >
      <div className="max-w-4xl mx-auto px-4 text-center">
        {/* Heading */}
        <h2 className="font-['Poppins'] text-[40px] font-bold text-[#d9d9d9] mb-4">
          Get in <span className="text-[#00d8ff]">Touch</span>
        </h2>
        <p className="font-['Poppins'] text-lg text-[#a7a7a7] mb-12 max-w-2xl mx-auto">
          Have a question about my work? Write your message here and it will open in your email app, ready to send.
        </p>

        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="bg-[#1a1a1a] p-8 rounded-2xl shadow-lg space-y-6"
        >
          {/* Email */}
          <div>
            <label
              htmlFor="email"
              className="block  text-sm text-start font-medium text-[#d9d9d9] mb-2"
            >
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              placeholder="Enter your email"
              className="w-full p-4 rounded-lg bg-[#0d0d0d] border border-[#2a2a2a] text-[#d9d9d9] placeholder-[#777] focus:outline-none focus:border-[#00d8ff]"
              required
            />
          </div>

          {/* Message */}
          <div>
            <label
              htmlFor="message"
              className="block text-sm text-start font-medium text-[#d9d9d9] mb-2"
            >
              Message
            </label>
            <textarea
              id="message"
              name="message"
              placeholder="Write your message..."
              rows={5}
              className="w-full p-4 rounded-lg bg-[#0d0d0d] border border-[#2a2a2a] text-[#d9d9d9] placeholder-[#777] focus:outline-none focus:border-[#00d8ff]"
              required
            />
          </div>

          {/* Button */}
          <button
            type="submit"
            className="w-full py-4 bg-gradient-to-r from-[#00d8ff] to-[#cd6799] text-white font-semibold rounded-lg shadow-lg hover:opacity-90 transition"
          >
            Open in Email
          </button>
        </form>
      </div>
    </section>
  );
};

export default Contact;
