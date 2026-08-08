interface Props {
  value: string;
}

export default function Badge({
  value
}: Props) {
  return (
    <span
      className={`badge badge-${value.toLowerCase()}`}
    >
      {value}
    </span>
  );
}