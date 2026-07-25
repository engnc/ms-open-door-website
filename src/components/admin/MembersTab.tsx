"use client";

import { useStore } from "@/lib/store";
import Avatar from "@/components/Avatar";
import { timeAgo } from "@/lib/format";

export default function MembersTab() {
  const { members, currentMember, suspendMember, activateMember } = useStore();

  return (
    <div className="border border-border bg-surface">
      <table className="w-full border-collapse text-left text-[14px]">
        <thead>
          <tr className="font-display border-b border-border text-[11px] tracking-[0.1em] text-muted">
            <th className="px-5 py-3 font-medium">ÜYE</th>
            <th className="px-5 py-3 font-medium">ROL</th>
            <th className="px-5 py-3 font-medium">DURUM</th>
            <th className="px-5 py-3 font-medium">KATILIM</th>
            <th className="px-5 py-3 font-medium text-right">İŞLEM</th>
          </tr>
        </thead>
        <tbody>
          {members.map((m) => (
            <tr key={m.id} className="border-b border-border last:border-0">
              <td className="px-5 py-3">
                <div className="flex items-center gap-3">
                  <Avatar member={m} size={30} />
                  <div>
                    <p className="font-display text-[13px]">{m.name}</p>
                    <p className="text-[12px] text-muted">{m.email}</p>
                  </div>
                </div>
              </td>
              <td className="px-5 py-3 text-foreground-soft">
                {m.role === "admin" ? "Yönetici" : "Üye"}
              </td>
              <td className="px-5 py-3">
                <span
                  className={`font-display text-[11px] tracking-[0.08em] ${
                    m.status === "active" ? "text-foreground-soft" : "text-accent"
                  }`}
                >
                  {m.status === "active" ? "AKTİF" : "ASKIYA ALINDI"}
                </span>
              </td>
              <td className="px-5 py-3 text-foreground-soft">
                {timeAgo(m.joinedAt)}
              </td>
              <td className="px-5 py-3 text-right">
                {m.role !== "admin" && m.id !== currentMember?.id && (
                  <button
                    onClick={() =>
                      m.status === "active"
                        ? suspendMember(m.id)
                        : activateMember(m.id)
                    }
                    className="font-display cursor-pointer border border-border px-3 py-1.5 text-[11px] tracking-[0.08em] hover:border-foreground"
                  >
                    {m.status === "active" ? "ASKIYA AL" : "AKTİFLEŞTİR"}
                  </button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
