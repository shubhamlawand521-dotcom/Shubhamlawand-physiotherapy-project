
import Link from "next/link";
import {
  Activity,
  HeartPulse,
  Bone,
  Dumbbell,
  ArrowRight,
  CheckCircle
} from "lucide-react";

const services = [
  {
    icon: Activity,
    title: "Sports Physiotherapy",
    desc: "Rehabilitation support for sports-related injuries."
  },
  {
    icon: Bone,
    title: "Orthopedic Therapy",
    desc: "Care for joint, muscle and bone-related conditions."
  },
  {
    icon: HeartPulse,
    title: "Pain Management",
    desc: "Personalized approaches to managing pain."
  },
  {
    icon: Dumbbell,
    title: "Rehabilitation",
    desc: "Guided exercises to improve mobility and strength."
  }
];

export default function Home() {
  return (
    <>
      <section className="bg-teal-50">
        <div className="max-w-7xl mx-auto px-6 py-24 grid md:grid-cols-2 gap-12 items-center">

          <div>
            <p className="text-teal-700 font-semibold mb-4">
              YOUR HEALTH, OUR PRIORITY
            </p>

            <h1 className="text-4xl md:text-6xl font-bold text-slate-900 leading-tight">
              Move Better.
              <span className="text-teal-600"> Live Better.</span>
            </h1>

            <p className="text-slate-600 mt-6 text-lg">
              Expert physiotherapy and personalized rehabilitation
              to help you get back to doing what you love.
            </p>

            <div className="flex flex-wrap gap-4 mt-8">
              <Link href="/contact"
                className="bg-teal-600 text-white px-7 py-4 rounded-full font-semibold hover:bg-teal-700">
                Book Appointment
                <ArrowRight className="inline ml-2" size={18}/>
              </Link>

              <Link href="/about"
                className="border border-teal-600 text-teal-700 px-7 py-4 rounded-full font-semibold">
                Learn More
              </Link>
            </div>

            <div className="flex flex-wrap gap-5 mt-8 text-slate-600">
              <span>
                <CheckCircle className="inline text-teal-600"/>
                Patient-focused
              </span>
              <span>
                <CheckCircle className="inline text-teal-600"/>
                Personalized care
              </span>
            </div>
          </div>

          <img
            src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=1000"
            alt="Physiotherapy and patient care"
            className="rounded-3xl shadow-xl w-full h-[420px] object-cover"
          />

        </div>
      </section>

      <section className="py-20 max-w-7xl mx-auto px-6">

        <div className="text-center mb-12">
          <p className="text-teal-600 font-bold">WHAT WE OFFER</p>

          <h2 className="text-3xl md:text-4xl font-bold mt-3">
            Our Physiotherapy Services
          </h2>

          <p className="text-slate-500 mt-4">
            Personalized care for a healthier and more active life.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">

          {services.map((service) => {
            const Icon = service.icon;

            return (
              <div key={service.title}
                className="p-7 rounded-2xl border border-slate-100 shadow-sm hover:shadow-lg transition">

                <Icon size={38} className="text-teal-600 mb-5"/>

                <h3 className="font-bold text-xl mb-3">
                  {service.title}
                </h3>

                <p className="text-slate-500">
                  {service.desc}
                </p>

              </div>
            );
          })}

        </div>
      </section>

      <section className="bg-slate-900 text-white py-20 text-center px-6">

        <h2 className="text-3xl md:text-4xl font-bold">
          Ready to Start Your Recovery?
        </h2>

        <p className="text-slate-300 mt-4">
          Take the first step towards better movement and healthier living.
        </p>

        <Link href="/contact"
          className="inline-block mt-8 bg-teal-500 px-8 py-4 rounded-full font-bold">
          Contact Us Today
        </Link>

      </section>
    </>
  );
}
