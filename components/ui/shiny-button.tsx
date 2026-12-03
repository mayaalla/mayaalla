import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type SharedProps = {
  children: ReactNode;
  className?: string;
};

type ShinyLinkProps = SharedProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "children" | "className" | "href"> & {
    href: string;
  };

type ShinyButtonActionProps = SharedProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children" | "className" | "type"> & {
    href?: undefined;
  };

export type ShinyButtonProps = ShinyLinkProps | ShinyButtonActionProps;

function renderContent(children: ReactNode) {
  return (
    <span className="portfolio-resume-shiny-content">
      <span>{children}</span>
    </span>
  );
}

export function ShinyButton(props: ShinyButtonProps) {
  if (props.href !== undefined) {
    const { href, children, className, ...linkProps } = props as ShinyLinkProps;

    return (
      <Button
        nativeButton={false}
        render={<a href={href} {...linkProps} />}
        className={cn("portfolio-resume-shiny", className)}
        size="resume"
        variant="outline"
      >
        {renderContent(children)}
      </Button>
    );
  }

  const { children, className, ...buttonProps } = props as ShinyButtonActionProps;

  return (
    <Button
      {...buttonProps}
      className={cn("portfolio-resume-shiny", className)}
      size="resume"
      type="button"
      variant="outline"
    >
      {renderContent(children)}
    </Button>
  );
}
