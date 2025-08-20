"use client";


import { motion } from 'framer-motion';
import { Card, CardContent } from "../../components/ui/card";
import { Ear, Settings, Goal } from "lucide-react";

function BenefitGrid() {
  const benefits = [
    {
      icon: <Ear className="w-8 h-8 text-green-600 mb-2" />,
      title: "Deep Listening",
      desc: "We understand your needs before building solutions.",
    },
    {
      icon: <Settings className="w-8 h-8 text-green-600 mb-2" />,
      title: "Tailored Systems",
      desc: "Custom automation and AI for your unique business.",
    },
    {
      icon: <Goal className="w-8 h-8 text-green-600 mb-2" />,
      title: "Visible Outcomes",
      desc: "Clear results and measurable improvements.",
    },
  ];
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
      {benefits.map((b, i) => (
        <Card key={i} className="rounded-xl shadow-md">
          <CardContent className="flex flex-col items-center p-6">
            {b.icon}
            <h3 className="text-lg font-semibold mb-1">{b.title}</h3>
            <p className="text-gray-500 text-sm text-center">{b.desc}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

export default function Page() {
  return (
    <main className="min-h-screen p-8">
      <h1 className="p-16 text-4xl font-bold text-pretty text-center text-white">Our service tailored to you, built for results</h1>
  <BenefitGrid />

      {/* CREDIBILITY SNAPSHOT */}
  <section className="relative max-w-5xl mx-auto py-12 sm:py-16 px-4 text-center mt-16">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-2xl sm:text-3xl font-bold mb-10"
        >
          Service Areas
        </motion.h2>
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-3 md:gap-y-16"
        >
          <div>
            <h3 className="text-xl sm:text-2xl font-semibold mb-2">AI & Automation</h3>
            <p className="text-gray-400 text-sm sm:text-base leading-relaxed">
              Streamlining workflows with custom AI solutions.
            </p>
          </div>
          <div>
            <h3 className="text-xl sm:text-2xl font-semibold mb-2">Modern Web Development</h3>
            <p className="text-gray-400 text-sm sm:text-base leading-relaxed">
              Next.js, Tailwind, and scalable architecture.
            </p>
          </div>
          <div>
            <h3 className="text-xl sm:text-2xl font-semibold mb-2">Business Efficiency</h3>
            <p className="text-gray-400 text-sm sm:text-base leading-relaxed">
              From manual tasks to fully automated systems.
            </p>
          </div>
          <div>
            <h3 className="text-xl sm:text-2xl font-semibold mb-2">Proven Results</h3>
            <p className="text-gray-400 text-sm sm:text-base leading-relaxed">
              Helping businesses grow through technology.
            </p>
          </div>
          <div>
            <h3 className="text-xl sm:text-2xl font-semibold mb-2">Collaborative Approach</h3>
            <p className="text-gray-400 text-sm sm:text-base leading-relaxed">
              Working closely with teams to achieve goals.
            </p>
          </div>
          <div>
            <h3 className="text-xl sm:text-2xl font-semibold mb-2">Client-Centric</h3>
            <p className="text-gray-400 text-sm sm:text-base leading-relaxed">
              Tailored solutions that fit your unique needs.
            </p>
          </div>
        </motion.div>
      </section>
    </main>
  );
}