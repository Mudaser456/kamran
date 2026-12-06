import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProjectDetail from "@/components/ProjectDetail";
import { getContent } from "@/lib/content";
import { projectSlug } from "@/lib/slug";

export const dynamic = "force-dynamic";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const content = await getContent();
  const project = content.projects.items.find((p) => projectSlug(p) === slug);
  if (!project) {
    return { title: "Project Not Found — EverestEcom" };
  }
  return {
    title: `${project.title} — Case Study | EverestEcom`,
    description: project.overview || project.meta,
  };
}

export default async function ProjectPage({ params }: PageProps) {
  const { slug } = await params;
  const content = await getContent();
  const items = content.projects.items;
  const index = items.findIndex((p) => projectSlug(p) === slug);

  if (index === -1) notFound();

  const project = items[index];
  const next = items[(index + 1) % items.length];

  return (
    <main>
      <Navbar
        logoUrl={content.settings.logoUrl}
        links={content.settings.navLinks}
      />
      <ProjectDetail
        project={project}
        next={
          next && next !== project
            ? { title: next.title, slug: projectSlug(next) }
            : null
        }
      />
      <Footer data={content.footer} logoUrl={content.settings.logoUrl} />
    </main>
  );
}
