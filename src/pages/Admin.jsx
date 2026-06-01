import React from "react";
import { PageShell } from "../components/Layout";
import {
  ADMIN_STATS,
  PENDING_APPROVALS,
  ADMIN_USERS,
} from "../mock/data";

const PAGE = "mx-auto w-full max-w-7xl px-6 py-10 lg:px-10";
const CARD = "rounded-xl border border-[#E3DFD5] bg-[#F2F0EA] p-5";
const BTN_GREEN = "rounded-lg bg-[#4A6741] px-3 py-1 text-xs font-semibold text-white";
const BTN_OUTLINE = "rounded-lg border border-[#E3DFD5] px-3 py-1 text-xs font-semibold";

function Admin() {
  return (
    <PageShell>
      <div className={PAGE}>
        <p className="text-xs font-bold uppercase text-[#5C6656]">Admin</p>
        <h1 className="text-4xl font-extrabold">Platform overview</h1>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className={CARD}>
            <p className="text-xs font-bold uppercase text-[#5C6656]">Tasks</p>
            <p className="mt-2 text-3xl font-extrabold">{ADMIN_STATS.totalTasks}</p>
          </div>
          <div className={CARD}>
            <p className="text-xs font-bold uppercase text-[#5C6656]">Users</p>
            <p className="mt-2 text-3xl font-extrabold">{ADMIN_STATS.totalUsers}</p>
          </div>
          <div className={CARD}>
            <p className="text-xs font-bold uppercase text-[#5C6656]">Pending</p>
            <p className="mt-2 text-3xl font-extrabold">
              {ADMIN_STATS.pendingApprovals}
            </p>
          </div>
          <div className={CARD}>
            <p className="text-xs font-bold uppercase text-[#5C6656]">Avg rating</p>
            <p className="mt-2 text-3xl font-extrabold">{ADMIN_STATS.avgRating}</p>
          </div>
        </div>

        <h2 className="mt-10 text-xl font-bold">Tasks waiting for approval</h2>
        <div className={"mt-4 overflow-hidden " + CARD}>
          <table className="w-full text-sm">
            <thead className="bg-[#F2F0EA] text-left">
              <tr>
                <th className="px-4 py-3">Task</th>
                <th className="px-4 py-3">Creator</th>
                <th className="px-4 py-3">Created</th>
                <th className="px-4 py-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody>
              {PENDING_APPROVALS.map(function (row) {
                return (
                  <tr key={row.id} className="border-t border-[#E3DFD5]">
                    <td className="px-4 py-3 font-semibold">{row.name}</td>
                    <td className="px-4 py-3">{row.creator}</td>
                    <td className="px-4 py-3 text-[#5C6656]">{row.createdAt}</td>
                    <td className="px-4 py-3 text-right">
                      <button type="button" className={BTN_OUTLINE + " mr-2"}>
                        Reject
                      </button>
                      <button type="button" className={BTN_GREEN}>
                        Approve
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <h2 className="mt-10 text-xl font-bold">Users</h2>
        <div className={"mt-4 overflow-hidden " + CARD}>
          <table className="w-full text-sm">
            <thead className="text-left">
              <tr>
                <th className="px-4 py-3">Name</th>
                <th className="px-4 py-3">Email</th>
                <th className="px-4 py-3">Role</th>
                <th className="px-4 py-3">Status</th>
              </tr>
            </thead>
            <tbody>
              {ADMIN_USERS.map(function (user) {
                return (
                  <tr key={user.id} className="border-t border-[#E3DFD5]">
                    <td className="px-4 py-3 font-semibold">{user.name}</td>
                    <td className="px-4 py-3">{user.email}</td>
                    <td className="px-4 py-3">{user.role}</td>
                    <td className="px-4 py-3">{user.status}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </PageShell>
  );
}

export default Admin;
