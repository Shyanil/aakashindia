import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProjectDetailView from "@/components/ProjectDetailView";
import { completedProjectSlugs, getCompletedProject } from "@/lib/completed-projects";
import { getOngoingProject, ongoingProjectSlugs } from "@/lib/ongoing-projects";
import { isStatusSlug, STATUS_SLUGS } from "@/lib/portfolio";
import { ArchiveShell, archiveMetadata } from "../archive";
import "../project-detail.css";

// Handles status archives (/portfolio/completed/, /portfolio/ongoing/, /portfolio/upcoming/)
// and project detail pages (/portfolio/<slug>/).

export function generateStaticParams() {
  return [...STATUS_SLUGS, ...completedProjectSlugs, ...ongoingProjectSlugs].map((status) => ({
    status,
  }));
}

export async function generateMetadata(props: PageProps<"/portfolio/[status]">): Promise<Metadata> {
  const { status } = await props.params;
  if (isStatusSlug(status)) return archiveMetadata(status, 1);

  const project = getCompletedProject(status) ?? getOngoingProject(status);
  if (!project) return {};
  return {
    title: project.seoTitle,
    description: project.description,
    alternates: { canonical: project.path },
    openGraph: {
      type: "article",
      url: project.path,
      title: project.seoTitle,
      description: project.description,
      images: [
        {
          url: project.ogImage.src,
          width: project.ogImage.width,
          height: project.ogImage.height,
        },
      ],
    },
  };
}

export default async function PortfolioStatus(props: PageProps<"/portfolio/[status]">) {
  const { status } = await props.params;
  if (isStatusSlug(status)) {
    return <ArchiveShell searchParams={props.searchParams} page={1} status={status} />;
  }

  const project = getCompletedProject(status) ?? getOngoingProject(status);
  if (!project) notFound();
  return <ProjectDetailView project={project} />;
}
