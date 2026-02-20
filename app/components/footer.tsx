// src/components/footer.tsx
import Link from 'next/link';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t bg-slate-50 text-slate-600">
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
          {/* Brand/Copyright */}
          <div className="text-sm">
            © {currentYear} <span className="font-semibold text-slate-900">APIFoundation</span>. 
            Built for scalability.
          </div>

          {/* Secondary Navigation */}
          <nav className="flex gap-6 text-sm font-medium">
            <Link href="/docs" className="hover:text-blue-600 transition-colors">
              API Docs
            </Link>
            <Link href="/system-status" className="hover:text-blue-600 transition-colors">
              System Status
            </Link>
            <Link href="/support" className="hover:text-blue-600 transition-colors">
              Support
            </Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}