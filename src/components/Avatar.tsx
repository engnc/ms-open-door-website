import type { Member } from "@/lib/types";
import { avatarColor, initials } from "@/lib/format";

export default function Avatar({
  member,
  size = 40,
}: {
  member: Pick<Member, "id" | "name">;
  size?: number;
}) {
  return (
    <span
      className="flex shrink-0 items-center justify-center rounded-full font-display font-medium text-background"
      style={{
        width: size,
        height: size,
        backgroundColor: avatarColor(member.id),
        fontSize: size * 0.38,
      }}
    >
      {initials(member.name) || "?"}
    </span>
  );
}
