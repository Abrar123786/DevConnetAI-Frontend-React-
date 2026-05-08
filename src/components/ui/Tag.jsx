/** variant: "default" | "green" | "blue" | "cyan" */
export default function Tag({ children, variant = "default" }) {
  const variantClass = {
    default: "tag",
    green:   "tag tag-green",
    blue:    "tag tag-blue",
    cyan:    "tag tag-cyan",
  }[variant] || "tag";

  return <span className={variantClass}>{children}</span>;
}
