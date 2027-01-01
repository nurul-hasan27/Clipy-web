import { useState } from "react";
import Cat from "./Cat";
import Icon from "./Icon";

function Tag({ icon, name, when }) {
  return (
    <span className="wb-tag">
      <i>
        <Icon name={icon} />
      </i>
      <b>{name}</b>
      <em>{when}</em>
    </span>
  );
}

const poseAt = (hour) => {
  if (hour < 6) return "sleep";
  if (hour < 11) return "stretch";
  if (hour < 14) return "play";
  if (hour < 17) return "wash";
  if (hour < 21) return "loaf";
  return "drowsy";
};

function CatClock() {
  const [hour, setHour] = useState(12);
  const clock = `${hour % 12 || 12}:00 ${hour < 12 ? "AM" : "PM"}`;

  return (
    <article className="wb-tell">
      <h3>A cat that tells the time.</h3>
      <p>Slide through the day and watch.</p>
      <div className="wb-art">
        <div className="wb-purr">
          <div className="cat-black">
            <Cat pose={poseAt(hour)} />
          </div>
        </div>
        <div className="wb-time">
          <b>{clock}</b>
          <input
            type="range"
            min="0"
            max="23"
            step="1"
            value={hour}
            onChange={(event) => setHour(Number(event.target.value))}
            aria-label="Hour of the day"
            aria-valuetext={clock}
          />
        </div>
      </div>
    </article>
  );
}

export default function Features() {
  return (
    <section className="wb-w wb-grid" aria-label="What it does">
      <article>
        <h3>Search everything.</h3>
        <p>Type a word. There it is.</p>
        <div className="wb-art">
          <div className="wb-find">
            <Icon name="search" size={22} weight={1.5} />
            <span>north gate</span>
            <u />
          </div>
          <div className="wb-clip" data-k="text">
            <Tag icon="text" name="Text" when="2 min" />
            <p>
              Meet at the <mark>north gate</mark> at 6. I have both tickets.
            </p>
          </div>
        </div>
      </article>

      <article>
        <h3>Pin what you use most.</h3>
        <p>Always one click away.</p>
        <div className="wb-art wb-pin">
          <div className="wb-clip" data-k="text">
            <Tag icon="text" name="Text" />
            <p>
              42 Lake View Road,
              <br />
              Pune 411001
            </p>
            <span className="wb-pinned">
              <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M8.2 3 H15.8 L15 9.6 L18.2 13 V14.6 H5.8 V13 L9 9.6 Z" fill="currentColor" />
                <path d="M12 14.6 V21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </span>
          </div>
        </div>
      </article>

      <article>
        <h3>Screenshots too.</h3>
        <p>They join your clips by themselves.</p>
        <div className="wb-art">
          <div className="wb-shot">
            <Tag icon="screenshot" name="Screenshot" when="now" />
            <svg viewBox="0 0 300 190" preserveAspectRatio="xMidYMin slice" aria-hidden="true">
              <rect x="44" y="14" width="212" height="200" rx="16" fill="#fff" />
              <path d="M66 46 H140 M66 78 H222 M66 110 H206 M66 142 H216" stroke="#8294BD" strokeWidth="10" strokeLinecap="round" />
            </svg>
          </div>
        </div>
      </article>

      <CatClock />
    </section>
  );
}
