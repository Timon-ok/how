import Card from "./components/card";

export default function Home() {
  const cards = [
    { img: "/Matterhorn_from_Domhütte_-_2.jpg", title: "Matterhorn", text: "Iconic Alpine peak on the Swiss-Italian border, 4,478 meters high." },
    { img: "/pointe-dufour-tempetueuse-elevation-202208_dsf2150.webp", title: "Dufourspitze", text: "Highest peak in Switzerland at 4,634 meters, crowning the Monte Rosa massif in the Valais Alps." }
  ];

  return (
    <main className="flex items-center justify-center flex-col min-h-screen">
      <div className="columns-2 gap-2 md:gap-10">
        {cards.map(c => (
          <Card key={c.title} img={c.img} title={c.title} text={c.text} />
        ))}
      </div>
    </main>
  );
}
          