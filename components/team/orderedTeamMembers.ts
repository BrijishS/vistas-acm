import { teamDirectoryMembers, type TeamMember } from "@/data/team";

const leadershipOrder = [
  "Faculty Advisor",
  "Student Chairperson",
  "Student Vice Chairperson",
  "Student Secretary",
  "Student Treasurer",
  "Webmaster",
  "Membership Chair",
];

export function sortTeamMembers(members: TeamMember[]) {
  return [...members].sort((first, second) => {
    const firstRank = leadershipOrder.indexOf(first.role);
    const secondRank = leadershipOrder.indexOf(second.role);
    return (
      (firstRank < 0 ? Infinity : firstRank) -
      (secondRank < 0 ? Infinity : secondRank)
    );
  });
}

export const orderedTeamMembers = sortTeamMembers(teamDirectoryMembers);

export const teamCategories = Array.from(
  new Set(
    orderedTeamMembers.map((member) => member.category ?? member.department),
  ),
);
