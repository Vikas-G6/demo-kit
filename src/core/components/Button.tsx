import type { ReactNode, AnchorHTMLAttributes, ButtonHTMLAttributes } from "react";
import "./Button.css";

type Variant = "primary" | "secondary" | "link";

interface BaseProps {
  variant?: Variant;
  children: ReactNode;
  className?: string;
}

type ButtonProps = BaseProps &
  (
    | ({ href: string } & AnchorHTMLAttributes<HTMLAnchorElement>)
    | ({ href?: undefined } & ButtonHTMLAttributes<HTMLButtonElement>)
  );

export default function Button({ variant = "primary", children, className = "", ...rest }: ButtonProps) {
  const cls = `btn btn--${variant} ${className}`.trim();
  if ("href" in rest && rest.href !== undefined) {
    const { href, ...anchorRest } = rest as { href: string } & AnchorHTMLAttributes<HTMLAnchorElement>;
    return <a href={href} className={cls} {...anchorRest}>{children}</a>;
  }
  const btnRest = rest as ButtonHTMLAttributes<HTMLButtonElement>;
  return <button className={cls} {...btnRest}>{children}</button>;
}
