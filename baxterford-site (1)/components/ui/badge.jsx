export function Badge({ className = "", children, ...props }) {
  return <span className={`inline-flex items-center rounded px-2 py-1 text-xs border ${className}`} {...props}>{children}</span>;
}