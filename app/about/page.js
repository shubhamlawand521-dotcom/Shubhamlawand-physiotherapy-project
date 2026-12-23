
import { Heart, Target, Users } from "lucide-react";

export default function About() {
  return (
    <main>

      {/* About Hero Section */}
      <section className="bg-teal-50 py-20 text-center px-6">

        <p className="text-teal-600 font-bold">
          GET TO KNOW US
        </p>

        <h1 className="text-4xl md:text-5xl font-bold mt-4">
          About PhysioCare
        </h1>

        <p className="text-slate-600 mt-5 max-w-2xl mx-auto">
          Dedicated to helping people move confidently and
          enjoy healthier, more active lives.
        </p>

      </section>

      {/* Who We Are Section */}
      <section className="max-w-7xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-12 items-center">

        <img
          src="https://images.unsplash.com/photo-1538108149393-fbbd81895907?w=1000"
          alt="Healthcare clinic"
          className="rounded-3xl h-[400px] w-full object-cover"
        />

        <div>

          <p className="text-teal-600 font-bold">
            WHO WE ARE
          </p>

          <h2 className="text-3xl font-bold mt-3 mb-6">
            Your Partner in Better Health
          </h2>

          <p className="text-slate-600 leading-8">
            PhysioCare is a physiotherapy clinic concept focused
            on personalized rehabilitation, movement and wellness.
            We believe every patient deserves compassionate,
            individual attention and a care plan suited to their needs.
          </p>

          <p className="text-slate-600 leading-8 mt-4">
            Our goal is to support patients throughout their
            recovery journey with professional guidance and
            evidence-informed physiotherapy.
          </p>

        </div>

      </section>

      {/* Mission, Vision and Values */}
      <section className="bg-slate-50 py-20">

        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-8">

          {[
            {
              icon: Heart,
              title: "Our Mission",
              desc: "To provide compassionate and patient-centered care."
            },
            {
              icon: Target,
              title: "Our Vision",
              desc: "To encourage healthier and more active communities."
            },
            {
              icon: Users,
              title: "Our Values",
              desc: "Respect, trust, quality and continuous improvement."
            }
          ].map((item) => {

            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="bg-white p-9 rounded-2xl text-center shadow-sm"
              >

                <Icon
                  size={42}
                  className="text-teal-600 mx-auto mb-5"
                />

                <h3 className="text-xl font-bold mb-3">
                  {item.title}
                </h3>

                <p className="text-slate-500">
                  {item.desc}
                </p>

              </div>
            );

          })}

        </div>

      </section>

    </main>
  );
}
