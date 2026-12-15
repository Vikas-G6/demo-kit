import type { ElementType, ReactNode } from "react";
import "./Container.css";

interface Props {
  children: ReactNode;
  as?: ElementType;
  className?: string;
}

export default function Container({ children, as: Tag = "div", className = "" }: Props) {
  return <Tag className={`container ${className}`.trim()}>{children}</Tag>;
}
