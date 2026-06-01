import React from "react";
import { PageShell } from "../components/Layout";
import { Mail, Phone, MapPin, Heart, Users, ShieldCheck } from "lucide-react";

const PAGE = "mx-auto max-w-4xl px-6 py-16 lg:px-10";
const CARD = "rounded-xl border border-[#E3DFD5] bg-[#F2F0EA] p-6";

function About() {
  return (
    <PageShell>
      <section className={PAGE}>
        <p className="text-xs font-bold uppercase text-[#5C6656]">About kindred</p>
        <h1 className="mt-2 text-4xl font-extrabold lg:text-5xl">
          We don't believe in "volunteer tourism."
        </h1>
        <p className="mt-6 text-lg text-[#5C6656]">
          Kindred is a small board where communities ask for help and volunteers
          sign up for real tasks nearby.
        </p>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          <div className={CARD}>
            <Heart className="h-6 w-6 text-[#D95D39]" />
            <h3 className="mt-3 font-bold">Real causes</h3>
            <p className="mt-2 text-sm text-[#5C6656]">
              Tasks are posted by locals and reviewed before going live.
            </p>
          </div>
          <div className={CARD}>
            <Users className="h-6 w-6 text-[#4A6741]" />
            <h3 className="mt-3 font-bold">Real people</h3>
            <p className="mt-2 text-sm text-[#5C6656]">
              Hours and reviews are tracked on your profile.
            </p>
          </div>
          <div className={CARD}>
            <ShieldCheck className="h-6 w-6 text-[#4A6741]" />
            <h3 className="mt-3 font-bold">Real privacy</h3>
            <p className="mt-2 text-sm text-[#5C6656]">
              Host contact details only show after you sign up.
            </p>
          </div>
        </div>

        <h2 className="mt-12 text-sm font-bold uppercase text-[#5C6656]">
          Get in touch
        </h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-3">
          <div className={CARD + " flex items-center gap-3"}>
            <Mail className="h-5 w-5" />
            <span className="text-sm">hello@kindred.community</span>
          </div>
          <div className={CARD + " flex items-center gap-3"}>
            <Phone className="h-5 w-5" />
            <span className="text-sm">+91 44 0000 0000</span>
          </div>
          <div className={CARD + " flex items-center gap-3"}>
            <MapPin className="h-5 w-5" />
            <span className="text-sm">Chennai, India</span>
          </div>
        </div>
      </section>
    </PageShell>
  );
}

export default About;
