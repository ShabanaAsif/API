import Link from 'next/link';

export default function Header() {
  return (
    <header className="border-b bg-white">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        {/* Logo / Brand */}
        <div className="flex items-center gap-4">
          <Link href="/" className="text-xl font-bold tracking-tight text-blue-600">
            API Foundation
          </Link>
        </div>

        {/* Navigation - Black text for high contrast */}
        <nav className="flex items-center gap-6 text-sm font-bold">
          <Link href="/dashboard/projects" className="text-black transition-colors hover:text-blue-600">
            Projects
          </Link>
          <Link href="/dashboard/tasks" className="text-black transition-colors hover:text-blue-600">
            Tasks
          </Link>
          <Link href="/dashboard/users" className="text-black transition-colors hover:text-blue-600">
            Users
          </Link>
        </nav>

        {/* Action Area */}
        <div className="flex items-center gap-4">
          <button className="rounded-md bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800 transition-all cursor-pointer">
            New Project
          </button>
        </div>
      </div>
    </header>
  );
}
