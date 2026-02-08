type NavLinkProps = {
  href: string;
  label: string;
  active?: boolean;
};

export function NavLink({ href, label, active = false }: NavLinkProps) {
  return (
    <a
      href={href}
      className={`relative pb-2 text-sm transition-colors ${
        active ? 'text-foreground' : 'text-muted-foreground hover:text-foreground'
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
