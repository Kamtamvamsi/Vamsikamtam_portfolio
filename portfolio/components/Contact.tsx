"use client";

import emailjs from "@emailjs/browser";
import { useRef } from "react";

export default function Contact() {
  const form = useRef<HTMLFormElement>(null);

  const sendEmail = (e: any) => {
    e.preventDefault();

    emailjs.sendForm(
      "SERVICE_ID",
      "TEMPLATE_ID",
      form.current!,
      "PUBLIC_KEY"
    );

    alert("Message Sent!");
  };

  return (
    <section
      id="contact"
      className="py-24 px-6"
    >
      <div className="max-w-3xl mx-auto">
        <h2 className="text-5xl font-bold mb-10">
          Contact
        </h2>

        <form
          ref={form}
          onSubmit={sendEmail}
          className="space-y-6"
        >
          <input
            type="text"
            name="user_name"
            placeholder="Name"
            className="w-full p-4 bg-zinc-900 rounded-xl"
          />

          <input
            type="email"
            name="user_email"
            placeholder="Email"
            className="w-full p-4 bg-zinc-900 rounded-xl"
          />

          <textarea
            name="message"
            placeholder="Message"
            rows={6}
            className="w-full p-4 bg-zinc-900 rounded-xl"
          />

          <button className="bg-cyan-500 px-8 py-3 rounded-xl">
            Send
          </button>
        </form>
      </div>
    </section>
  );
}