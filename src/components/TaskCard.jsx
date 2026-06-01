import React from "react";
import { Link } from "react-router-dom";
import { Calendar, MapPin, Users, Star } from "lucide-react";

// Plain function — we pick colors with if/else (easy to read when learning).
function getStatusStyle(status) {
  let background = "#E8E5DC";
  let color = "#5C6656";
  let label = "Draft";

  if (status === "APPROVED") {
    background = "#E5EBE2";
    color = "#4A6741";
    label = "Public";
  } else if (status === "PENDING") {
    background = "#FBEED1";
    color = "#A67B16";
    label = "Pending review";
  } else if (status === "REJECTED") {
    background = "#F7DDD2";
    color = "#A8431E";
    label = "Rejected";
  } else if (status === "COMPLETED") {
    background = "#1C2219";
    color = "#FAF9F6";
    label = "Completed";
  }

  return { background, color, label };
}

export function StatusChip(props) {
  const style = getStatusStyle(props.status);

  return (
    <span
      className="inline-flex rounded-full px-2 py-1 text-xs font-bold uppercase"
      style={{ background: style.background, color: style.color }}
    >
      {style.label}
    </span>
  );
}

function formatDate(isoString) {
  const date = new Date(isoString);
  return date.toLocaleDateString("en-IN", {
    weekday: "short",
    day: "numeric",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function TaskCard(props) {
  const task = props.task;
  const showImage = props.compact !== true;

  const taskUrl = "/task/" + task.id;
  const filled = task.currentSignups / task.totalSlots;
  const percentFull = filled * 100;
  if (percentFull > 100) {
    // cap at 100% for the bar
  }
  const barWidth = Math.min(100, percentFull) + "%";
  let barColor = "#4A6741";
  if (filled > 0.85) {
    barColor = "#D95D39";
  }

  return (
    <Link
      to={taskUrl}
      className="block overflow-hidden rounded-xl border border-[#E3DFD5] bg-[#F2F0EA] hover:bg-[#E8E5DC]"
    >
      {showImage && (
        <div className="relative h-40">
          <img
            src={task.image}
            alt={task.name}
            className="h-full w-full object-cover"
          />
          <div className="absolute left-3 top-3">
            <StatusChip status={task.approvalStatus} />
          </div>
        </div>
      )}

      <div className="p-5">
        <h3 className="text-lg font-bold text-[#1C2219]">{task.name}</h3>
        <p className="mt-2 text-sm text-[#5C6656]">{task.description}</p>

        <div className="mt-4 space-y-2 text-sm">
          <div className="flex items-center gap-2">
            <Calendar className="h-4 w-4 text-[#5C6656]" />
            <span>{formatDate(task.dateTime)}</span>
            <span className="text-[#5C6656]">· {task.durationHours}h</span>
          </div>
          <div className="flex items-center gap-2">
            <MapPin className="h-4 w-4 text-[#5C6656]" />
            <span>{task.location.address}</span>
          </div>
        </div>

        <div className="mt-4 flex items-center justify-between text-sm">
          <div className="flex items-center gap-2">
            <Users className="h-4 w-4 text-[#5C6656]" />
            <span className="font-semibold">
              {task.currentSignups}/{task.totalSlots} filled
            </span>
          </div>
          {task.rating !== null && task.rating !== undefined && (
            <div className="flex items-center gap-1">
              <Star className="h-4 w-4 text-[#D9A039]" />
              <span className="font-semibold">{task.rating}</span>
            </div>
          )}
        </div>

        <div className="mt-4 h-2 rounded-full bg-[#E8E5DC]">
          <div
            className="h-2 rounded-full"
            style={{ width: barWidth, background: barColor }}
          />
        </div>
      </div>
    </Link>
  );
}
