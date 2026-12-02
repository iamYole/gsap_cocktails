import { useGSAP } from '@gsap/react';
import { cocktailLists, mockTailLists } from '../../constants';
import gsap from 'gsap';

function Cocktails() {
  useGSAP(() => {
    const parallexTimeline = gsap.timeline({
      scrollTrigger: {
        trigger: '#cocktails',
        start: 'top 30%',
        end: 'bottom 80%',
        scrub: true,
      },
    });

    parallexTimeline
      .from('#c-left-leaf', {
        x: -100,
        y: 100,
      })
      .from('#c-right-leaf', {
        x: 100,
        y: 100,
      });
  });

  return (
    <section id="cocktails" className="noisy">
      <img
        src="images/cocktail-left-leaf.png"
        alt="left leaf"
        id="c-left-leaf"
      />
      <img
        src="images/cocktail-right-leaf.png"
        alt="right leaf"
        id="c-right-leaf"
      />

      <div className="list">
        <div className="popular">
          <h2>Most popular cocktails:</h2>
          <ul>
            {cocktailLists.map((ct) => (
              <li key={ct.name}>
                <div className="md:me-28">
                  <h3> {ct.name}</h3>
                  <p>
                    {ct.country} | {ct.detail}
                  </p>
                </div>
                <span>- {ct.price}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="loved">
          <h2>Most loved mocktails:</h2>
          <ul>
            {mockTailLists.map((mt) => (
              <li key={mt.name}>
                <div className="me-28">
                  <h3> {mt.name}</h3>
                  <p>
                    {mt.country} | {mt.detail}
                  </p>
                </div>
                <span>- {mt.price}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export default Cocktails;
