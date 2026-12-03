import type { ComponentProps } from "react";
import Image, { type StaticImageData } from "next/image";
import { cn } from "@/lib/utils";
import { InfiniteSlider } from "@/components/ui/infinite-slider";

type Logo = {
  src: StaticImageData;
  alt: string;
};

type LogoCloudProps = ComponentProps<"div"> & {
  logos: Logo[];
};

export function LogoCloud({ logos, className, ...props }: LogoCloudProps) {
  const logoGap = 32;

  return (
    <div
      {...props}
      aria-label="Technology logos"
      className={cn("logo-cloud", className)}
      role="region"
    >
      <InfiniteSlider gap={logoGap} speed={40}speedOnHover={20}>
        <ul className="logo-cloud-items" style={{ gap: logoGap }}>
          {logos.map((logo) => (
            <li className="logo-cloud-item" key={logo.alt}>
              <Image
                alt={logo.alt}
                className="logo-cloud-image"
                height={logo.src.height}
                src={logo.src}
                width={logo.src.width}
              />
            </li>
          ))}
        </ul>
      </InfiniteSlider>

    </div>
  );
}
