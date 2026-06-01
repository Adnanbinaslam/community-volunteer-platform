import React from "react";
import { useParams, Link } from "react-router-dom";
import { PageShell } from "../components/Layout";
import { TaskMap } from "../components/TaskMap";
import { StatusChip } from "../components/TaskCard";
import { taskById } from "../mock/data";
import {
  Calendar,
  MapPin,
  Users,
  Clock,
  Phone,
  Mail,
  Lock,
  Share2,
  ArrowLeft,
} from "lucide-react";

const PAGE = "mx-auto max-w-6xl px-6 py-10 lg:px-10";
const BTN_GREEN =
  "w-full rounded-lg bg-[#4A6741] py-3 font-semibold text-white";
const BTN_OUTLINE =
  "mt-2 w-full rounded-lg border border-[#E3DFD5] py-2 text-sm font-semibold";
const CARD = "rounded-xl border border-[#E3DFD5] bg-[#F2F0EA] p-6";

function TaskDetail() {
  const params = useParams();
  const taskId = params.id;
  const task = taskById(taskId);

  const [signedUp, setSignedUp] = React.useState(false);

  if (task === undefined) {
    return (
      <PageShell>
        <div className="py-20 text-center">
          <h1 className="text-2xl font-bold">Task not found</h1>
          <Link to="/browse" className="mt-4 inline-block text-[#4A6741] underline">
            Back to browse
          </Link>
        </div>
      </PageShell>
    );
  }

  const slotsLeft = task.totalSlots - task.currentSignups;
  const filled = task.currentSignups / task.totalSlots;
  const barPercent = Math.min(100, filled * 100);
  const barWidth = barPercent + "%";

  let barColor = "#4A6741";
  if (filled > 0.85) {
    barColor = "#D95D39";
  }

  const dateText = new Date(task.dateTime).toLocaleString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    hour: "2-digit",
    minute: "2-digit",
  });

  function handleSignupClick() {
    setSignedUp(true);
  }

  const mapCenter = [task.location.lat, task.location.lng];
  const mapTasks = [task];

  return (
    <PageShell>
      <div className={PAGE}>
        <Link
          to="/browse"
          className="mb-6 inline-flex items-center gap-1 text-sm text-[#5C6656]"
        >
          <ArrowLeft className="h-4 w-4" /> All tasks
        </Link>

        <div className="grid gap-10 lg:grid-cols-[1fr_320px]">
          <div>
            <div className="relative h-72 overflow-hidden rounded-xl border border-[#E3DFD5] lg:h-96">
              <img
                src={task.image}
                alt={task.name}
                className="h-full w-full object-cover"
              />
              <div className="absolute left-4 top-4">
                <StatusChip status={task.approvalStatus} />
              </div>
            </div>

            <h1 className="mt-6 text-3xl font-extrabold lg:text-4xl">{task.name}</h1>

            <div className="mt-4 flex flex-wrap gap-4 text-sm">
              <span className="flex items-center gap-2">
                <Calendar className="h-4 w-4" /> {dateText}
              </span>
              <span className="flex items-center gap-2">
                <Clock className="h-4 w-4" /> {task.durationHours} hours
              </span>
              <span className="flex items-center gap-2">
                <Users className="h-4 w-4" />
                {task.currentSignups}/{task.totalSlots} signed up
              </span>
            </div>

            <p className="mt-8 leading-relaxed">{task.description}</p>

            <div className="mt-8">
              <h2 className="text-sm font-bold uppercase text-[#5C6656]">
                Location
              </h2>
              <p className="mt-2 font-semibold">{task.location.address}</p>
              <p className="text-sm text-[#5C6656]">
                Meet at: {task.location.meetingPoint}
              </p>
              <div className="mt-4">
                <TaskMap tasks={mapTasks} center={mapCenter} height={280} />
              </div>
            </div>
          </div>

          <aside>
            <div className={CARD}>
              <p className="text-3xl font-extrabold">{slotsLeft}</p>
              <p className="text-xs font-bold uppercase text-[#5C6656]">
                slots left
              </p>

              <div className="mt-4 h-2 rounded-full bg-[#E8E5DC]">
                <div
                  className="h-2 rounded-full"
                  style={{ width: barWidth, background: barColor }}
                />
              </div>

              {!signedUp && (
                <button
                  type="button"
                  className={"mt-6 " + BTN_GREEN}
                  onClick={handleSignupClick}
                >
                  Reserve my slot
                </button>
              )}

              {signedUp && (
                <p className="mt-6 rounded-lg bg-[#E5EBE2] p-3 text-center text-sm font-semibold text-[#4A6741]">
                  You are signed up. See you there!
                </p>
              )}

              <button type="button" className={BTN_OUTLINE}>
                <Share2 className="mr-1 inline h-4 w-4" /> Share task
              </button>

              <div className="mt-6 border-t border-[#E3DFD5] pt-6">
                <p className="text-xs font-bold uppercase text-[#5C6656]">
                  Contact host
                </p>
                <p className="mt-2 flex items-center gap-2 text-sm">
                  <Mail className="h-4 w-4" /> {task.contactPerson.email}
                </p>
                <p className="mt-2 flex items-center gap-2 text-sm">
                  <Phone className="h-4 w-4" />
                  {signedUp ? (
                    task.contactPerson.phone
                  ) : (
                    <span className="text-[#5C6656]">
                      <Lock className="inline h-3 w-3" /> After signup
                    </span>
                  )}
                </p>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </PageShell>
  );
}

export default TaskDetail;
