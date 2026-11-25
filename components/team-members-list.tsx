import TeamMemberCard, { type TeamMember } from "@/components/team-member-card";

type TeamMembersListProps = {
  members: readonly TeamMember[];
};

export default function TeamMembersList({ members }: TeamMembersListProps) {
  return (
    <ul className="flex flex-wrap justify-center gap-y-7 *:w-1/3 min-[520px]:flex-nowrap min-[520px]:*:w-1/5">
      {members.map((member) => (
        <TeamMemberCard key={member.name} member={member} />
      ))}
    </ul>
  );
}
