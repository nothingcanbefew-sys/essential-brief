import Hero from "./components/Hero";
import Section from "./components/Section";

import { lawNews, footballNews } from "../data/news";

export default function Home() {
  return (
    <main>
      <div 
  style={{
    maxWidth: "1200px",
    margin: "0 auto",
    padding: "0 40px"
  }}
  >

        <Hero />

        <Section
          title="Law"
          emoji="⚖️"
          news={lawNews}
        />

        <Section
          title="Football"
          emoji="⚽"
          news={footballNews}
        />

      </div>
    </main>
  );
}