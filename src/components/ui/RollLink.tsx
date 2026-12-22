import type { ComponentProps } from "react";
import { Roll } from "./Roll";

type Props = Omit<ComponentProps<"a">, "children"> & { label: string };

export function RollLink({ label, ...props }: Props) {
  return (
    <a aria-label={label} {...props}>
      <Roll text={label} />
    </a>
  );
}
