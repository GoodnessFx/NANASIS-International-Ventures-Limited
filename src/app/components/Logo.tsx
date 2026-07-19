import React from "react";
import { Link } from "react-router";

export function Logo() {
  return (
    <Link to="/" className="flex items-center gap-2">
      <div className="h-8 w-8 bg-primary rounded-full flex items-center justify-center">
        <span className="text-accent font-bold text-lg">N</span>
      </div>
      <div className="text-2xl font-bold tracking-wider">
        <span className="text-accent">NANASIS</span>
        <div className="text-xs font-medium text-primary-foreground/80">The Original</div>
      </div>
    </Link>
  );
}
