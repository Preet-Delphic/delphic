import './StatsSection.css';

const STATS = [
  {
    value: '850+',
    label: 'Satisficed Customer',
    icon: '/assets/stats/icon-ribbon.svg',
    nodeId: '1:672',
  },
  {
    value: '5.0',
    label: 'Average Ratings',
    icon: '/assets/stats/icon-star.svg',
    nodeId: '1:679',
  },
  {
    value: '7',
    label: 'Countries Served',
    icon: '/assets/stats/icon-world.svg',
    nodeId: '1:686',
  },
  {
    value: '8+',
    label: 'Years of Experience',
    icon: '/assets/stats/icon-calendar.svg',
    nodeId: '1:693',
  },
] as const;

export function StatsSection() {
  return (
    <section className="stats frame" data-node-id="1:671">
      <div className="stats__inner">
        {STATS.map((stat) => (
          <div key={stat.label} className="stats__item" data-node-id={stat.nodeId}>
            <div className="stats__icon-wrap">
              <img
                className="stats__icon"
                src={stat.icon}
                alt=""
                width={72}
                height={72}
                decoding="async"
              />
            </div>
            <div className="stats__copy">
              <p className="stats__value">{stat.value}</p>
              <p className="stats__label">{stat.label}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
