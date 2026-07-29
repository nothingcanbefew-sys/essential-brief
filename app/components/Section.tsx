type News = {
  title: string;
  image: string;
  time: string;
};

type Props = {
  title: string;
  emoji: string;
  news: News[];
};

export default function Section({ title, emoji, news }: Props) {
  return (
    <section className="section">
      <div className="section-header">
        <h2>
          {emoji} {title}
        </h2>
      </div>

      <div className="cards">
        {news.map((item, index) => (
          <div className="card" key={index}>
            <img src={item.image} alt="" />
            <div className="content">
              <h3>{item.title}</h3>
              <p>{item.time}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}