export function Button({ asChild, className = "", children, ...props }) {
  const Cmp = asChild ? "a" : "button";
  return <Cmp className={`inline-flex items-center px-4 py-2 border border-transparent ${className}`} {...props}>{children}</Cmp>;
}