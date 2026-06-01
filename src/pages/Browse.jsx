import React from "react";
import { PageShell } from "../components/Layout";
import { TaskCard } from "../components/TaskCard";
import { TaskMap } from "../components/TaskMap";
import { TASKS } from "../mock/data";
import { Search, LayoutGrid, Map as MapIcon, Crosshair } from "lucide-react";

const PAGE = "mx-auto w-full max-w-7xl px-6 lg:px-10";
const BTN_GREEN =
  "rounded-lg bg-[#4A6741] px-3 py-2 text-sm font-semibold text-white";
const BTN_OUTLINE =
  "rounded-lg border border-[#E3DFD5] px-3 py-2 text-sm font-semibold text-[#1C2219]";
const CARD = "rounded-xl border border-[#E3DFD5] bg-[#F2F0EA] p-5";
const INPUT =
  "w-full rounded-lg border border-[#E3DFD5] px-3 py-2 text-sm";

function taskMatchesSearch(task, searchText) {
  if (searchText === "") {
    return true;
  }
  const lower = searchText.toLowerCase();
  const nameMatch = task.name.toLowerCase().includes(lower);
  const addressMatch = task.location.address.toLowerCase().includes(lower);
  return nameMatch || addressMatch;
}

function Browse() {
  const [view, setView] = React.useState("grid");
  const [maxDistance, setMaxDistance] = React.useState(50);
  const [searchText, setSearchText] = React.useState("");
  const [nearMeOn, setNearMeOn] = React.useState(false);

  const visibleTasks = [];

  for (let i = 0; i < TASKS.length; i++) {
    const task = TASKS[i];
    const isApproved = task.approvalStatus === "APPROVED";
    const closeEnough = task.distanceKm <= maxDistance;
    const matchesSearch = taskMatchesSearch(task, searchText);

    if (isApproved && closeEnough && matchesSearch) {
      visibleTasks.push(task);
    }
  }

  let gridButtonClass = BTN_OUTLINE;
  let mapButtonClass = BTN_OUTLINE;
  if (view === "grid") {
    gridButtonClass = BTN_GREEN;
  }
  if (view === "map") {
    mapButtonClass = BTN_GREEN;
  }

  let nearMeButtonClass = BTN_OUTLINE;
  if (nearMeOn) {
    nearMeButtonClass = BTN_GREEN;
  }

  const taskCount = visibleTasks.length;
  let heading = taskCount + " open tasks near you.";
  if (taskCount === 1) {
    heading = "1 open task near you.";
  }

  return (
    <PageShell>
      <div className={PAGE + " py-10"}>
        <h1 className="text-4xl font-extrabold text-[#1C2219]">{heading}</h1>

        <div className="mt-6 flex gap-2">
          <button
            type="button"
            className={gridButtonClass}
            onClick={function () {
              setView("grid");
            }}
          >
            <LayoutGrid className="mr-1 inline h-4 w-4" /> Grid
          </button>
          <button
            type="button"
            className={mapButtonClass}
            onClick={function () {
              setView("map");
            }}
          >
            <MapIcon className="mr-1 inline h-4 w-4" /> Map
          </button>
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-[260px_1fr]">
          <aside className="space-y-4">
            <div className={CARD}>
              <label className="mb-2 block text-xs font-bold uppercase text-[#5C6656]">
                <Search className="mr-1 inline h-3 w-3" /> Search
              </label>
              <input
                type="text"
                className={INPUT}
                value={searchText}
                onChange={function (e) {
                  setSearchText(e.target.value);
                }}
                placeholder="Beach cleanup, food bank…"
              />
            </div>

            <div className={CARD}>
              <p className="mb-2 text-xs font-bold uppercase text-[#5C6656]">
                Distance (km)
              </p>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  className={maxDistance === 5 ? BTN_GREEN : BTN_OUTLINE}
                  onClick={function () {
                    setMaxDistance(5);
                  }}
                >
                  5
                </button>
                <button
                  type="button"
                  className={maxDistance === 10 ? BTN_GREEN : BTN_OUTLINE}
                  onClick={function () {
                    setMaxDistance(10);
                  }}
                >
                  10
                </button>
                <button
                  type="button"
                  className={maxDistance === 25 ? BTN_GREEN : BTN_OUTLINE}
                  onClick={function () {
                    setMaxDistance(25);
                  }}
                >
                  25
                </button>
                <button
                  type="button"
                  className={maxDistance === 50 ? BTN_GREEN : BTN_OUTLINE}
                  onClick={function () {
                    setMaxDistance(50);
                  }}
                >
                  50
                </button>
              </div>
              <button
                type="button"
                className={"mt-4 w-full " + nearMeButtonClass}
                onClick={function () {
                  setNearMeOn(!nearMeOn);
                }}
              >
                <Crosshair className="mr-1 inline h-4 w-4" />
                {nearMeOn ? "Using your location" : "Use near me"}
              </button>
            </div>
          </aside>

          <div>
            {view === "grid" && (
              <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                {visibleTasks.map(function (task) {
                  return <TaskCard key={task.id} task={task} />;
                })}
                {visibleTasks.length === 0 && (
                  <p className="col-span-full text-center text-[#5C6656]">
                    No tasks match. Try a wider distance or clear search.
                  </p>
                )}
              </div>
            )}

            {view === "map" && <TaskMap tasks={visibleTasks} height={600} />}
          </div>
        </div>
      </div>
    </PageShell>
  );
}

export default Browse;
