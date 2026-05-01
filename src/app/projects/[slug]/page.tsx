import { notFound } from "next/navigation";
import data from "@/data/portfolio.json";
import { ProjectClient } from "./ProjectClient";

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = data.projects.find((p) => p.slug === slug);

  if (!project) notFound();

  return <ProjectClient project={project} allProjects={data.projects} />;
}
