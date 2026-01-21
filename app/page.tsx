import Card from "./components/card";

export default function Home() {
  return (
    <main className="flex items-center justify-center min-h-screen">
      <div className="flex flex-row gap-2 md:gap-10">
        <Card img="/Matterhorn_from_Domhütte_-_2.jpg" title="Matterhorn" text="Iconic Alpine peak on the Swiss-Italian border, 4,478 meters high."/>
        <Card img="/channels4_profile.jpg" title="Uncle Baobao" text="A beloved feline companion known for his charming personality and adorable antics."/>
      </div>
     
    </main>
  );
}
