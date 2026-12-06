import type { Metadata } from "next";
import { notFound } from "next/navigation";
import TeamMemberProfilePage from "@/components/pages/TeamMemberProfilePage";
import { teamDirectoryMembers } from "@/data/team";

type TeamMemberRouteProps = {
  params: Promise<{ memberId: string }>;
};

function findMember(memberId: string) {
  const id = Number(memberId);
  return Number.isInteger(id)
    ? teamDirectoryMembers.find((member) => member.id === id)
    : undefined;
}

export async function generateMetadata({
  params,
}: TeamMemberRouteProps): Promise<Metadata> {
  const { memberId } = await params;
  const member = findMember(memberId);

  return {
    title: member ? `${member.name} · VISTAS ACM` : "Team Portfolio · VISTAS ACM",
  };
}

export default async function TeamMemberRoute({
  params,
}: TeamMemberRouteProps) {
  const { memberId } = await params;
  const member = findMember(memberId);

  if (!member) notFound();

  return <TeamMemberProfilePage member={member} />;
}
