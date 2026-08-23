import ProjectDetailsView from "@/src/features/projects/components/ProjectDetailsView";

interface ProjectDetailsPageProps {
  params: Promise<{ projectId: string }>;
}

const ProjectDetailsPage = async ({ params }: ProjectDetailsPageProps) => {
  const { projectId } = await params;
  return <ProjectDetailsView projectId={projectId} />;
};

export default ProjectDetailsPage;
