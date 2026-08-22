import IssueStatusChart from "./IssueStatusChart";
import MyFocus from "./MyFocus";
import ProjectOverview from "./ProjectOverview";
import SummaryCards from "./SummaryCards";

const DashboardView = () => (
  <div className="mx-auto w-full max-w-7xl space-y-6">
    <div>
      <p className="text-sm font-medium text-primary">Workspace overview</p>
      <h1 className="mt-1 font-dm-sans text-2xl font-semibold tracking-tight text-text-primary sm:text-3xl">
        Good morning, Rashid
      </h1>
      <p className="mt-1 text-sm text-text-subtle">
        Here&apos;s what&apos;s happening across your projects.
      </p>
    </div>

    <SummaryCards />

    <div className="grid items-start gap-6 xl:grid-cols-[minmax(0,1.45fr)_minmax(19rem,0.75fr)]">
      <div className="space-y-6">
        <IssueStatusChart />
        <ProjectOverview />
      </div>
      <MyFocus />
    </div>
  </div>
);

export default DashboardView;
