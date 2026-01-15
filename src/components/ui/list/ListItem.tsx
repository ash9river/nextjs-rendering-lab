interface Props {
  content: string;
}

export function ListItem({ content }: Readonly<Props>) {
  return <div>{content}</div>;
}
