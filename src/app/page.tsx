import { contact, hero, site, statement, works } from "@/lib/content";
import { Nav } from "./_components/Nav";
import { Hero } from "./_components/Hero";
import { Statement } from "./_components/Statement";
import { Works } from "./_components/Works";
import { Contact } from "./_components/Contact";
import { Footer } from "./_components/Footer";

export default function Home() {
  return (
    <>
      <Nav site={site} />
      <main className="flex-1">
        <Hero hero={hero} />
        <Statement statement={statement} />
        <Works works={works} />
        <Contact contact={contact} />
      </main>
      <Footer site={site} />
    </>
  );
}
