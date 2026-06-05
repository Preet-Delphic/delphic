import { assets } from '../assets';
import { PeopleWhiteMark } from './PeopleWhiteMark';
import './GroupSection.css';

const HUB_BAR_HEIGHTS = [57, 38, 24, 39, 57] as const;

function GroupConnector({ side }: { side: 'left' | 'right' }) {
  return (
    <div className={`group__connector group__connector--${side}`} aria-hidden>
      {side === 'right' && <span className="group__connector-dot" />}
      <span className="group__connector-line" />
      {side === 'left' && <span className="group__connector-dot" />}
    </div>
  );
}

function HubBars({ className }: { className?: string }) {
  return (
    <div className={`group__hub-bars ${className ?? ''}`.trim()} aria-hidden>
      {HUB_BAR_HEIGHTS.map((height, i) => (
        <span key={i} className="group__hub-bar" style={{ height: `${height}px` }} />
      ))}
    </div>
  );
}

export function GroupSection() {
  return (
    <section className="group frame" data-node-id="1:1482">
      <div className="group__bg" data-node-id="1:1484">
        <img
          className="group__ribbon"
          src={assets.group.ribbon}
          alt=""
          aria-hidden
          data-node-id="1:1485"
        />

        <img
          className="group__ripples"
          src={assets.group.ripples}
          alt=""
          aria-hidden
          data-node-id="1:1489"
        />

        <div className="group__container" data-node-id="1:1486">
          <div className="group__copy" data-node-id="1:1493">
            <p className="group__label" data-node-id="1:1495">
              Part Of Gulati Groups
            </p>
            <h2 className="group__heading" data-node-id="1:1496">
              <span>ONE GROUP</span>
              <span>MANY</span>
              <span className="group__heading-accent">
                STRENGTH.
                <span className="group__heading-rule" aria-hidden />
              </span>
            </h2>
            <p className="group__body" data-node-id="1:1499">
              United by a shared vision and driven by excellence, our group
              companies work together to create lasting impact.
            </p>
          </div>

          <div className="group__network" data-node-id="1:1500">
            <div className="group__network-inner" data-node-id="1:1501">
              <div className="group__satellites group__satellites--left" data-node-id="1:1502">
                <div className="group__node-row">
                  <div className="group__card group__card--left" data-node-id="1:1506">
                    <img src={assets.group.zklyrera} alt="Zklyrera Spirits" data-node-id="1:1507" />
                  </div>
                  <GroupConnector side="left" />
                </div>
                <div className="group__node-row">
                  <div className="group__card group__card--left" data-node-id="1:1513">
                    <img src={assets.group.ziglaria} alt="Ziglaria International School" data-node-id="1:1514" />
                  </div>
                  <GroupConnector side="left" />
                </div>
              </div>

              <div className="group__hub" data-node-id="1:1519">
                <div className="group__hub-inner" data-node-id="1:1520">
                  <img
                    className="group__hub-logo"
                    src={assets.group.delphicWordmark}
                    alt="Delphic"
                    data-node-id="1:1521"
                  />
                  <div className="group__hub-bars-wrap" aria-hidden>
                    <HubBars className="group__hub-bars--right" />
                    <HubBars className="group__hub-bars--left" />
                  </div>
                  <div className="group__gi" data-node-id="1:1534">
                    <img
                      className="group__gi-logo"
                      src={assets.group.giLogo}
                      alt=""
                      data-node-id="1:1535"
                    />
                    <p className="group__gi-text" data-node-id="1:1536">
                      <span data-node-id="1:1537">Gulati</span>
                      <span data-node-id="1:1538">Industries</span>
                    </p>
                  </div>
                </div>
              </div>

              <div className="group__satellites group__satellites--right" data-node-id="1:1539">
                <div className="group__node-row">
                  <GroupConnector side="right" />
                  <div className="group__card group__card--right" data-node-id="1:1545">
                    <img src={assets.group.zephyr} alt="ZEPHYR" data-node-id="1:1546" />
                  </div>
                </div>
                <div className="group__node-row">
                  <GroupConnector side="right" />
                  <div className="group__card group__card--right" data-node-id="1:1574">
                    <img src={assets.group.acconcy} alt="Acconcy" data-node-id="1:1575" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="group__mark-wrap" data-node-id="1:1610">
          <PeopleWhiteMark />
        </div>

        <div className="group__bottom-bar" aria-hidden data-node-id="1:1617" />
      </div>

      <div className="group__sidebar" data-node-id="1:1483">
        <p className="group__vertical-label" aria-hidden data-node-id="1:1616">
          <span>Group Network</span>
        </p>
      </div>
    </section>
  );
}
