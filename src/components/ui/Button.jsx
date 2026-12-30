
import React from "react";
import { ArrowUpRight } from "lucide-react";
import site from "../../content/site.json";

export default function Button({
    children,
    href = site.whatsapp,
    secondary = false,
    ...props
}) {
    return (
        <a
            href={href}
            className={`button ${secondary ? "button-secondary" : "button-primary"}`}
            {...props}
        >
            {children}
            <ArrowUpRight size={17} />
        </a>
    );
}
