
import Link from "next/link";
import { Activity, Phone, Mail, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-white pt-14 pb-6">

      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-10">

        {/* Website Logo */}
        <div>
          <div className="flex items-center gap-2 text-2xl font-bold mb-4">
            <Activity className="text-teal-400" />
            PhysioCare
          </div>

          <p className="text-slate-400">
            Helping you move better, feel stronger and live healthier.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="font-bold text-lg mb-4">
            Quick Links
          </h3>

          <div className="flex flex-col gap-3 text-slate-400">
            <Link href="/">Home</Link>
            <Link href="/about">About Us</Link>
            <Link href="/contact">Contact Us</Link>
          </div>
        </div>

        {/* Contact Details */}
        <div>
          <h3 className="font-bold text-lg mb-4">
            Contact
          </h3>

          <p className="text-slate-400 mb-3 flex gap-2">
            <Phone size={18} /> +91 98765 43210
          </p>

          <p className="text-slate-400 mb-3 flex gap-2">
            <Mail size={18} /> hello@physiocare.com
          </p>

          <p className="text-slate-400 flex gap-2">
            <MapPin size={18} /> Pune, Maharashtra, India
          </p>
        </div>

      </div>

      {/* Copyright */}
      <div className="text-center text-slate-500 border-t border-slate-800 mt-10 pt-6">
        © 2026 PhysioCare. All rights reserved.
      </div>

    </footer>
  );
}
