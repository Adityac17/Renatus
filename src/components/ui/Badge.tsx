export function Badge({ children }: { children: string }) {
  return (
    <span className="inline-flex items-center gap-2 text-[13px] leading-[1.55] font-medium tracking-[.02em] uppercase before:size-1.5 before:rounded-full before:bg-orange">
      {children}
    </span>
  );
}
