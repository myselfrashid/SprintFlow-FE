"use client";

import {
  CheckCircleIcon,
  CircleNotchIcon,
  ListBulletsIcon,
  WarningCircleIcon,
} from "@phosphor-icons/react";

import { selectIssueSummary } from "@/src/features/issues/store/selectors";
import { useAppSelector } from "@/src/store/hooks";

const SummaryCards = () => {
  const summary = useAppSelector(selectIssueSummary);

  const cards = [
    {
      label: "Total Issues",
      value: summary.total,
      icon: ListBulletsIcon,
      iconClassName: "bg-primary-light text-primary",
    },
    {
      label: "In Progress",
      value: summary.inProgress,
      icon: CircleNotchIcon,
      iconClassName: "bg-status-progress-bg text-status-progress",
    },
    {
      label: "High Priority",
      value: summary.highPriority,
      icon: WarningCircleIcon,
      iconClassName: "bg-danger-light text-danger",
    },
    {
      label: "Completed",
      value: summary.completed,
      icon: CheckCircleIcon,
      iconClassName: "bg-status-done-bg text-status-done",
    },
  ];

  return (
    <section aria-label="Issue summary" className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {cards.map(({ label, value, icon: Icon, iconClassName }) => (
        <article key={label} className="rounded-xl border border-border bg-surface p-5">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-sm font-medium text-text-secondary">{label}</p>
              <p className="mt-2 font-dm-sans text-3xl font-semibold tracking-tight text-text-primary">
                {value}
              </p>
            </div>
            <span className={`rounded-lg p-2.5 ${iconClassName}`}>
              <Icon size={21} weight="duotone" />
            </span>
          </div>
        </article>
      ))}
    </section>
  );
};

export default SummaryCards;
