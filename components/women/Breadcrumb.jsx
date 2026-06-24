import Link from "next/link";

export default function Breadcrumb({ label = "Women" }) {
  return (
    <div className="flex items-center gap-2 text-sm text-mid-text mb-6">
      <Link href="/" className="hover:text-gold transition-colors">
        Home
      </Link>
      <span>›</span>
      <span className="text-dark-text font-medium">{label}</span>
    </div>
  );
}