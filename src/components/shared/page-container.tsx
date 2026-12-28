import type { ComponentPropsWithoutRef } from "react";

import { cn } from "@/lib/utils";

export function PageContainer({ className, children, ...props }: ComponentPropsWithoutRef<"div">) {
  return (
    <div className={cn("portfolio-container", className)} {...props}>
      {children}
    </div>
  );
}
