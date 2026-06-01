import React from "react";
import { Link } from "react-router-dom";
import { PageShell } from "../components/Layout";
import { TaskCard } from "../components/TaskCard";
import { USER, MY_SIGNUPS_UPCOMING, taskById } from "../mock/data";

const PAGE = "mx-auto w-full max-w-7xl px-6 py-10 lg:px-10";
const CARD = "rounded-xl border border-[#E3DFD5] bg-[#F2F0EA] p-5";
const BTN_GREEN = "rounded-lg bg-[#4A6741] px-4 py-2 text-sm font-semibold text-white";

function StatBox(props) {
  return (
    <div className={CARD}>
      <p className="text-xs font-bold uppercase text-[#5C6656]">{props.label}</p>
      <p className="mt-2 text-3xl font-extrabold">{props.value}</p>
    </div>
  );
}

function Dashboard() {
  const firstName = USER.name.split(" ")[0];

  const upcomingTasks = [];
  for (let i = 0; i < MY_SIGNUPS_UPCOMING.length; i++) {
    const signup = MY_SIGNUPS_UPCOMING[i];
    const task = taskById(signup.taskId);
    if (task) {
      upcomingTasks.push(task);
    }
  }

  return (
    <PageShell>
      <div className={PAGE}>
        <p className="text-xs font-bold uppercase text-[#5C6656]">
          Volunteer dashboard
        </p>
        <h1 className="text-4xl font-extrabold">Hi, {firstName}.</h1>
        <p className="mt-2 text-[#5C6656]">
          Here are your stats and upcoming signups.
        </p>

        <Link to="/browse" className={"mt-4 inline-block " + BTN_GREEN}>
          Browse more tasks
        </Link>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatBox label="Hours this year" value={USER.hoursContributed} />
          <StatBox label="Tasks done" value={USER.tasksCompleted} />
          <StatBox label="Your rating" value={USER.rating} />
          <StatBox label="Upcoming" value={upcomingTasks.length} />
        </div>

        <h2 className="mt-10 text-2xl font-bold">Upcoming signups</h2>
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {upcomingTasks.map(function (task) {
            return <TaskCard key={task.id} task={task} />;
          })}
          {upcomingTasks.length === 0 && (
            <p className="text-[#5C6656]">No upcoming signups yet.</p>
          )}
        </div>
      </div>
    </PageShell>
  );
}

export default Dashboard;
