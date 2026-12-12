import type { Metadata } from "next";
import ProjectDetailView from "@/components/ProjectDetailView";
import { rivieraProject } from "@/lib/riviera";
import "../project-detail.css";

export const metadata: Metadata = {
  title: rivieraProject.seoTitle,
  description: rivieraProject.description,
  alternates: { canonical: rivieraProject.path },
  openGraph: {
    type: "article",
    url: rivieraProject.path,
    title: rivieraProject.seoTitle,
    description: rivieraProject.description,
    images: [
      {
        url: rivieraProject.ogImage.src,
        width: rivieraProject.ogImage.width,
        height: rivieraProject.ogImage.height,
      },
    ],
  },
};

export default function RivieraPage() {
  return <ProjectDetailView project={rivieraProject} />;
}
