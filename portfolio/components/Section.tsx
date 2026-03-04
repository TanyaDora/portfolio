"use client";

export default function Section({
  id,
  title,
  subtitle,
  children,
}: {
  id: string;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      className="mx-auto max-w-6xl px-4 py-14 sm:py-16"
      style={{
        // Prevent sticky navbar overlap when jumping to anchor links:
        scrollMarginTop: "88px",
      }}
    >
      <div className="mb-6 sm:mb-8">
        <h2 className="text-3xl font-semibold tracking-tight">{title}</h2>
        {subtitle ? (
          <p className="mt-2 text-sm" style={{ color: "rgb(var(--muted))" }}>
            {subtitle}
          </p>
        ) : null}
      </div>

      {children}
    </section>
  );
}