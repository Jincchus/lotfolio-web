export default function LotDetailPage({ params }: { params: { id: string } }) {
  return <main className="p-4"><h1 className="text-xl font-bold">Lot 상세 #{params.id}</h1></main>;
}
