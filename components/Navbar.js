
"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X, Activity } from "lucide-react";

export default function Navbar() {
const [open, setOpen] = useState(false);

const links = [
{ name: "Home", href: "/" },
{ name: "About Us", href: "/about" },
{ name: "Contact Us", href: "/contact" },
];

return (
<nav className="bg-white shadow-sm sticky top-0 z-50">
<div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
<Link href="/" className="flex items-center gap-2">
<Activity className="text-teal-600" size={30} />
<span className="text-2xl font-bold text-slate-800">
Physio<span className="text-teal-600">Care</span>
</span>
</Link>

<div className="hidden md:flex gap-8 items-center">
{links.map((link) => (
<Link
key={link.href}
href={link.href}
className="text-slate-700 hover:text-teal-600 font-medium"
>
{link.name}
</Link>
))}
<Link
href="/contact"
className="bg-teal-600 text-white px-6 py-3 rounded-full hover:bg-teal-700"
>
Book Appointment
</Link>
</div>

<button
className="md:hidden"
onClick={() => setOpen(!open)}
aria-label="Toggle navigation"
aria-expanded={open}
>
{open ? <X /> : <Menu />}
</button>
</div>

{open && (
<div className="md:hidden flex flex-col gap-4 px-6 pb-5">
{links.map((link) => (
<Link
key={link.href}
href={link.href}
onClick={() => setOpen(false)}
>
{link.name}
</Link>
))}
<Link href="/contact" onClick={() => setOpen(false)}>
Book Appointment
</Link>
</div>
)}
</nav>
);
}
