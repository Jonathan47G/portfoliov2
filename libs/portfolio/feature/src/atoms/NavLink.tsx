type NavLinkProps = {
  href: string;
  label: string;
  active?: boolean;
};

export function NavLink({ href, label, active = false }: NavLinkProps) {
  return (
    <a
      href={href}
      className={`group relative pb-2 text-sm font-medium transition-colors ${
        active
          ? 'text-slate-900 dark:text-slate-100'
          : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-slate-100'
      }`}
    >
      {label}
      <span
        className={`absolute inset-x-0 -bottom-0.5 h-px origin-left bg-blue-500 transition-transform duration-300 dark:bg-cyan-300 ${
          active ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
        }`}
      />
    </a>
  );
}
