
"use client";

import { useState } from "react";
import { Phone, Mail, MapPin } from "lucide-react";

export default function Contact() {

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: ""
  });

  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();

    const subject = encodeURIComponent(
      "Physiotherapy Appointment Request"
    );

    const body = encodeURIComponent(
      `Name: ${form.name}
Email: ${form.email}
Phone: ${form.phone}
Message: ${form.message}`
    );

    window.location.href =
      `mailto:hello@physiocare.com?subject=${subject}&body=${body}`;

    setSubmitted(true);
  }

  return (
    <main>

      {/* Contact Heading */}
      <section className="bg-teal-50 py-20 text-center px-6">

        <h1 className="text-4xl md:text-5xl font-bold">
          Contact Us
        </h1>

        <p className="text-slate-600 mt-4">
          We are here to help you take the next step towards better health.
        </p>

      </section>

      {/* Contact Information and Form */}
      <section className="max-w-7xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-12">

        {/* Contact Details */}
        <div>

          <h2 className="text-3xl font-bold mb-8">
            Get In Touch
          </h2>

          <div className="space-y-7">

            <div className="flex gap-4">
              <Phone className="text-teal-600"/>

              <div>
                <h3 className="font-bold">Phone</h3>
                <p className="text-slate-500">
                  +91 98765 43210
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <Mail className="text-teal-600"/>

              <div>
                <h3 className="font-bold">Email</h3>
                <p className="text-slate-500">
                  hello@physiocare.com
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <MapPin className="text-teal-600"/>

              <div>
                <h3 className="font-bold">Location</h3>
                <p className="text-slate-500">
                  Pune, Maharashtra, India
                </p>
              </div>
            </div>

          </div>
        </div>

        {/* Contact Form */}
        <form
          onSubmit={handleSubmit}
          className="bg-white shadow-lg border rounded-2xl p-8 space-y-5"
        >

          <h2 className="text-2xl font-bold">
            Send Us a Message
          </h2>

          <input
            required
            placeholder="Your Name"
            className="w-full border p-4 rounded-lg"
            value={form.name}
            onChange={e =>
              setForm({ ...form, name: e.target.value })
            }
          />

          <input
            required
            type="email"
            placeholder="Email Address"
            className="w-full border p-4 rounded-lg"
            value={form.email}
            onChange={e =>
              setForm({ ...form, email: e.target.value })
            }
          />

          <input
            required
            type="tel"
            placeholder="Phone Number"
            className="w-full border p-4 rounded-lg"
            value={form.phone}
            onChange={e =>
              setForm({ ...form, phone: e.target.value })
            }
          />

          <textarea
            required
            rows="5"
            placeholder="How can we help you?"
            className="w-full border p-4 rounded-lg"
            value={form.message}
            onChange={e =>
              setForm({ ...form, message: e.target.value })
            }
          />

          <button
            type="submit"
            className="w-full bg-teal-600 text-white py-4 rounded-lg font-bold hover:bg-teal-700"
          >
            Send Message
          </button>

          {submitted && (
            <p className="text-teal-700 text-sm">
              Your email application should open with your message.
            </p>
          )}

        </form>

      </section>

    </main>
  );
}
