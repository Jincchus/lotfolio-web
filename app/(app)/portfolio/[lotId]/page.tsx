export default function PortfolioLotPage({ params }: { params: { lotId: string } }) {
  return <main className="p-4"><h1 className="text-xl font-bold">Lot {params.lotId}</h1></main>;
}
