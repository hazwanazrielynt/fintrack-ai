import Link from "next/link";

interface PageHeaderProps {
  title: string;
  subtitle: string;
}

export default function PageHeader({ title, subtitle }: PageHeaderProps) {
  return (
    <header className="flex flex-wrap justify-between items-center gap-4 mb-10">
      <div>
        <h2 className="text-3xl font-bold text-gray-800">{title}</h2>
        <p className="text-gray-500 mt-2">{subtitle}</p>
      </div>

      <Link
        href="/settings"
        className="bg-white rounded-full px-5 py-3 shadow-sm text-gray-800 hover:bg-pink-50 transition-colors whitespace-nowrap"
      >
        👤 My Account
      </Link>
    </header>
  );
}
