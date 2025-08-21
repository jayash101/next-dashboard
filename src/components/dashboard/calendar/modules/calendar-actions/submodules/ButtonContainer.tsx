import { Button } from "@/components/ui/button";
import React from "react";

const ButtonContainer = ({
  className,
  label,
  variant,
  children,
}: {
  className?: string;
  label: string;
  variant?:
    | "link"
    | "default"
    | "destructive"
    | "outline"
    | "secondary"
    | "ghost"
    | null
    | undefined;
  children?: React.ReactNode;
}) => {
  return (
    <section className="self-end flex gap-4">
      <Button
        className={`gap-2 items-center w-fit cursor-pointer ${className}`}
        variant={variant}
      >
        {children}
        {label}
      </Button>
    </section>
  );
};

export default ButtonContainer;
