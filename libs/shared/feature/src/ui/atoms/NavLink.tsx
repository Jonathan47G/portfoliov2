type NavLinkProps = {
  href: string;
  label: string;
  active?: boolean;
};

export function NavLink({ href, label, active = false }: NavLinkProps) {
  return (
    <a
      href={href}
      className={`relative pb-2 text-xs font-medium tracking-wide transition-colors ${
        active ? 'text-slate-100' : 'text-slate-300 hover:text-slate-100'
      }`}
    >
      {label}
      <span
        className={`absolute inset-x-0 -bottom-0.5 h-px bg-primary transition-opacity ${
          active ? 'opacity-100' : 'opacity-0'
        }`}
      />
    </a>
  );
}
