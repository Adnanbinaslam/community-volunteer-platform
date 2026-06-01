import React from "react";
import { Link } from "react-router-dom";
import { PageShell } from "../components/Layout";
import { TaskCard } from "../components/TaskCard";
import {
  STATS,
  TASKS,
  FEATURED_TASK_IDS,
  HOW_IT_WORKS,
} from "../mock/data";
import { ArrowRight, Sparkles, ShieldCheck, MapPinned } from "lucide-react";

const PAGE = "mx-auto w-full max-w-7xl px-6 lg:px-10";
const BTN_GREEN =
  "inline-block rounded-lg bg-[#4A6741] px-6 py-3 font-semibold text-white hover:bg-[#3B5234]";
const BTN_OUTLINE =
  "inline-block rounded-lg border border-[#E3DFD5] px-6 py-3 font-semibold text-[#1C2219] hover:bg-[#F2F0EA]";
const CARD =
  "rounded-xl border border-[#E3DFD5] bg-[#F2F0EA] p-8";

function Stat(props) {
  return (
    <div>
      <p className="text-4xl font-extrabold text-[#1C2219]">
        {props.value.toLocaleString("en-IN")}
      </p>
      <p className="mt-1 text-xs font-bold uppercase text-[#5C6656]">
        {props.label}
      </p>
    </div>
  );
}

function Landing() {
  const featuredTasks = [];

  for (let i = 0; i < TASKS.length; i++) {
    const task = TASKS[i];
    if (FEATURED_TASK_IDS.includes(task.id)) {
      featuredTasks.push(task);
    }
  }

  return (
    <PageShell>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-[#E8E5DC]" />
        <div className={PAGE + " py-20 lg:py-28"}>
          <p className="mb-4 flex items-center gap-2 text-xs font-bold uppercase text-[#5C6656]">
            <Sparkles className="h-4 w-4" />
            For people who'd rather show up
          </p>
          <h1 className="max-w-3xl text-5xl font-extrabold leading-tight text-[#1C2219] lg:text-6xl">
            Small hands.
            <br />
            <span className="text-[#4A6741]">Whole communities.</span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-[#5C6656]">
            Kindred is a community volunteer board. Browse tasks near you, sign
            up, and track your hours.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link to="/browse" className={BTN_GREEN}>
              Browse open tasks <ArrowRight className="inline h-4 w-4" />
            </Link>
            <Link to="/signup" className={BTN_OUTLINE}>
              Create an account
            </Link>
          </div>
          <div className="mt-12 grid grid-cols-2 gap-8 sm:grid-cols-4">
            <Stat value={STATS.totalTasks} label="Tasks posted" />
            <Stat value={STATS.totalVolunteers} label="Active volunteers" />
            <Stat value={STATS.hoursContributed} label="Hours given" />
            <Stat value={STATS.citiesActive} label="Cities" />
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className={PAGE + " py-16"}>
        <p className="text-xs font-bold uppercase text-[#5C6656]">How it works</p>
        <h2 className="mt-2 text-3xl font-bold text-[#1C2219] lg:text-4xl">
          Three steps from couch to community.
        </h2>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {HOW_IT_WORKS.map(function (step) {
            return (
              <div key={step.step} className={CARD}>
                <p className="text-4xl font-extrabold text-[#D95D39]">
                  {step.step}
                </p>
                <h3 className="mt-4 text-xl font-bold">{step.title}</h3>
                <p className="mt-2 text-sm text-[#5C6656]">{step.body}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Featured tasks */}
      <section className={PAGE + " py-16"}>
        <p className="text-xs font-bold uppercase text-[#5C6656]">
          Featured this week
        </p>
        <h2 className="mt-2 text-3xl font-bold">Causes worth your Sunday.</h2>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featuredTasks.map(function (task) {
            return <TaskCard key={task.id} task={task} />;
          })}
        </div>
        <Link to="/browse" className={"mt-8 inline-block " + BTN_OUTLINE}>
          See all tasks
        </Link>
      </section>

      {/* Trust */}
      <section className={PAGE + " py-16"}>
        <div className="grid gap-6 md:grid-cols-3">
          <div className={CARD}>
            <ShieldCheck className="h-8 w-8 text-[#4A6741]" />
            <h3 className="mt-4 text-xl font-bold">Admin-reviewed</h3>
            <p className="mt-2 text-sm text-[#5C6656]">
              Every task is checked before it goes live.
            </p>
          </div>
          <div className={CARD}>
            <MapPinned className="h-8 w-8 text-[#4A6741]" />
            <h3 className="mt-4 text-xl font-bold">Near you</h3>
            <p className="mt-2 text-sm text-[#5C6656]">
              Filter tasks by distance from your area.
            </p>
          </div>
          <div className={CARD}>
            <Sparkles className="h-8 w-8 text-[#4A6741]" />
            <h3 className="mt-4 text-xl font-bold">Track hours</h3>
            <p className="mt-2 text-sm text-[#5C6656]">
              See your impact add up over time.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className={PAGE + " pb-16"}>
        <div className="rounded-2xl bg-[#4A6741] p-10 text-white lg:p-14">
          <h2 className="text-3xl font-extrabold lg:text-4xl">
            Your Sunday is already booked. Make it count.
          </h2>
          <p className="mt-4 max-w-lg text-white/80">
            Open an account in 30 seconds. Sign up for your first task in 30
            more.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              to="/signup"
              className="rounded-lg bg-[#D95D39] px-6 py-3 font-semibold text-white"
            >
              Create free account
            </Link>
            <Link
              to="/browse"
              className="rounded-lg border border-white/40 px-6 py-3 font-semibold hover:bg-white/10"
            >
              Browse tasks first
            </Link>
          </div>
        </div>
      </section>
    </PageShell>
  );
}

export default Landing;
