import React from "react";
import { ArrowUpRight } from "lucide-react";
import site from "../../content/site.json";

export default function Button({
    children,
    href = site.whatsapp,
    secondary = false,
    icon: Icon = ArrowUpRight,
    iconPosition = "right",
    className = "",
    ...props
}) {
    return (
        <a
            href={href}
            className={[
                "button",
                secondary
                    ? "button-secondary"
                    : "button-primary",
                className,
            ].filter(Boolean).join(" ")}
            {...props}
        >
            {Icon && iconPosition === "left" && (
                <Icon size={17} aria-hidden="true" />
            )}

            {children}

            {Icon && iconPosition === "right" && (
                <Icon size={17} aria-hidden="true" />
            )}
        </a>
    );
}