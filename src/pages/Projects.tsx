import { PageHeader } from '../components/ui/PageHeader';
import { Featured, Studies } from '../sections/Projects';

export default function ProjectsPage() {
  return (
    <>
      <PageHeader title="Projects" intro="Two projects in active work, then the architectures I am studying. Every one opens to a diagram you can explore." />
      <div className="frame pb-4"><Featured as="h2" /><Studies as="h2" /></div>
    </>
  );
}
