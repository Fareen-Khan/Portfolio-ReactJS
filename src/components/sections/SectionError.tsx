export function SectionError({ what }: { what: string }) {
  return <p className="text-sm text-gray-500">Couldn't load {what} right now.</p>;
}
