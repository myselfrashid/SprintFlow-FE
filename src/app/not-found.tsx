import { ArrowLeftIcon } from "@phosphor-icons/react/dist/ssr";
import Link from "next/link";

const NotFound = () => (
  <div className="flex min-h-screen items-center justify-center bg-background p-6">
    <div className="max-w-md text-center">
      <p className="font-dm-sans text-6xl font-semibold text-primary">404</p>
      <h1 className="mt-4 font-dm-sans text-2xl font-semibold text-text-primary">Page not found</h1>
      <p className="mt-2 text-sm text-text-subtle">The page you requested does not exist or may have moved.</p>
      <Link href="/dashboard" className="mt-6 inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-white hover:bg-primary-hover"><ArrowLeftIcon size={16} />Back to dashboard</Link>
    </div>
  </div>
);

export default NotFound;
