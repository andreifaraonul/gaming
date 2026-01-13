import clsx from "clsx";

type FeatureCardProps = {
  title: string;
  description: string;
  accent?: boolean;
};

export function FeatureCard({ title, description, accent }: FeatureCardProps) {
  return (
    <div className={clsx("card", accent && "hero-card")}> 
      <h3 style={{ fontSize: 18, marginBottom: 8 }}>{title}</h3>
      <p style={{ color: "var(--muted)", lineHeight: 1.6 }}>{description}</p>
    </div>
  );
}
