"use client";

import { WarningCircleIcon } from "@phosphor-icons/react";

interface ErrorPageProps {
  reset: () => void;
}

const ErrorPage = ({ reset }: ErrorPageProps) => (
  <div className="flex min-h-[60vh] items-center justify-center p-6">
    <div className="max-w-md text-center">
      <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-danger-light text-danger">
        <WarningCircleIcon size={25} weight="duotone" />
      </span>
      <h1 className="mt-4 font-dm-sans text-xl font-semibold text-text-primary">Something went wrong</h1>
      <p className="mt-2 text-sm text-text-subtle">SprintFlow could not render this view. Your locally saved work is still available.</p>
      <button type="button" onClick={reset} className="mt-5 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-white hover:bg-primary-hover">Try again</button>
    </div>
  </div>
);

export default ErrorPage;
