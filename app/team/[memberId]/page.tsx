import { cache } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import TeamMemberProfilePage from "@/components/pages/TeamMemberProfilePage";
import { teamDirectoryMembers } from "@/data/team";
import { getSupabasePublicClient } from "@/lib/supabase";
import { mapPublicTeamMember } from "@/lib/public-content";

type TeamMemberRouteProps = {
  params: Promise<{ memberId: string }>;
};

const findMember = cache(async (memberId: string) => {
  const supabase = getSupabasePublicClient();

  if (/^\d+$/.test(memberId)) {
    const id = Number(memberId);
    if (supabase) {
      const { data, error } = await supabase
        .from("team_members")
        .select("*")
        .eq("source_id", id)
        .eq("published", true)
        .maybeSingle();

      if (error) {
        console.error("Could not load team member profile:", error.message);
        return teamDirectoryMembers.find((member) => member.id === id);
      }
      if (data) {
        return mapPublicTeamMember(data);
      }
      return undefined;
    }
    return teamDirectoryMembers.find((member) => member.id === id);
  }

  if (!supabase) return undefined;

  const { data, error } = await supabase
    .from("team_members")
    .select("*")
    .eq("id", memberId)
    .eq("published", true)
    .maybeSingle();

  if (error) {
    console.error("Could not load team member profile:", error.message);
    return undefined;
  }

  return mapPublicTeamMember(data);
});

export async function generateMetadata({
  params,
}: TeamMemberRouteProps): Promise<Metadata> {
  const { memberId } = await params;
  const member = await findMember(memberId);

  return {
    title: member ? `${member.name} · VISTAS ACM` : "Team Portfolio · VISTAS ACM",
  };
}

export default async function TeamMemberRoute({
  params,
}: TeamMemberRouteProps) {
  const { memberId } = await params;
  const member = await findMember(memberId);

  if (!member) notFound();

  return <TeamMemberProfilePage member={member} />;
}
