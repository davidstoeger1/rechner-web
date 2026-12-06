import type { ButtonHTMLAttributes } from "react";
import "./components.css";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement>;

/** Primäre Schaltfläche der App. */
export function Button({ type = "button", className, ...rest }: ButtonProps) {
  return <button type={type} className={className ? `button ${className}` : "button"} {...rest} />;
}
