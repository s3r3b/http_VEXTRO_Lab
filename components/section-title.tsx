type Props = {
  eyebrow: string;
  title: string;
};

export default function SectionTitle({ eyebrow, title }: Props) {
  return (
    <div className="mb-16">
      <p className="mb-4 font-mono text-sm tracking-[0.3em] text-cyan">
        {eyebrow}
      </p>

      <h2 className="text-4xl font-bold tracking-tight md:text-5xl">
        {title}
      </h2>
    </div>
  );
}