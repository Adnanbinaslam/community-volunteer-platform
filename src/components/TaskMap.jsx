import React from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";

// Beginner version: default map pins (no custom HTML icons).
export function TaskMap(props) {
  const tasks = props.tasks;
  const center = props.center || [13.05, 80.25];
  const height = props.height || 520;

  return (
    <div
      className="overflow-hidden rounded-xl border border-[#E3DFD5]"
      style={{ height: height }}
    >
      <MapContainer
        center={center}
        zoom={11}
        style={{ height: "100%", width: "100%" }}
      >
        <TileLayer
          attribution="OpenStreetMap"
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {tasks.map(function (task) {
          const position = [task.location.lat, task.location.lng];
          const taskUrl = "/task/" + task.id;

          return (
            <Marker key={task.id} position={position}>
              <Popup>
                <p className="font-bold">{task.name}</p>
                <p className="text-sm text-[#5C6656]">{task.location.address}</p>
                <a href={taskUrl} className="text-sm text-[#4A6741] underline">
                  View task
                </a>
              </Popup>
            </Marker>
          );
        })}
      </MapContainer>
    </div>
  );
}
