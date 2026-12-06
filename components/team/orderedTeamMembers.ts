import { teamDirectoryMembers } from "@/data/team";

const leadershipOrder = [
  "Faculty Advisor",
  "Student Chairperson",
  "Student Vice Chairperson",
  "Student Secretary",
  "Student Treasurer",
  "Webmaster",
  "Membership Chair",
];

export const orderedTeamMembers = [...teamDirectoryMembers].sort((first, second) => {
  const firstRank = leadershipOrder.indexOf(first.role);
  const secondRank = leadershipOrder.indexOf(second.role);
  return (firstRank < 0 ? Infinity : firstRank) - (secondRank < 0 ? Infinity : secondRank);
});

export const teamCategories = Array.from(
  new Set(
    orderedTeamMembers.map((member) => member.category ?? member.department),
  ),
);
