import { WHY_CHOOSE_US } from '../data/academyData';

export function WhyChooseUs() {
  return (
    <section
      id="why-choose-us"
      className="py-20 lg:py-28 bg-[#0B3B2E] pattern-lattice-dark text-white border-b border-[#115240]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl pb-12 border-b border-white/15">
          <p className="text-sm font-medium text-[#E5C158] mb-2">Our Commitment</p>
          <h2
            className="font-display font-semibold text-white tracking-tight leading-tight"
            style={{ fontSize: 'clamp(2rem, 3.2vw, 3rem)', textWrap: 'balance' }}
          >
            Why Choose Us
          </h2>
          <p className="mt-3 text-base text-white/80 leading-relaxed">
            Built around sincerity, individual care, and steady schedules so learning the Book of
            Allah remains consistent for every household.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-b border-white/15">
          {WHY_CHOOSE_US.map((item, idx) => {
            const desktopCol = idx % 3;
            const desktopRow = Math.floor(idx / 3);
            const tabletCol = idx % 2;

            return (
              <div
                key={item.number}
                className={[
                  'py-8 sm:py-10',
                  // Mobile top hairline between items
                  idx > 0 ? 'border-t border-white/15' : '',
                  // Tablet 2-column rhythm
                  idx < 2 ? 'md:border-t-0' : 'md:border-t md:border-white/15',
                  tabletCol === 0 ? 'md:pr-8' : 'md:pl-8 md:border-l md:border-white/15',
                  // Desktop 3-column rhythm
                  desktopRow === 0
                    ? 'lg:border-t-0 lg:border-b lg:border-white/15'
                    : 'lg:border-t-0 lg:border-b-0',
                  desktopCol === 0
                    ? 'lg:pl-0 lg:pr-9 lg:border-l-0'
                    : desktopCol === 1
                      ? 'lg:px-9 lg:border-l lg:border-white/15'
                      : 'lg:pl-9 lg:pr-0 lg:border-l lg:border-white/15',
                ].join(' ')}
              >
                <span className="font-display text-2xl font-semibold text-[#E5C158] tabular-nums">
                  {item.number}.
                </span>
                <h3 className="mt-3 font-display text-2xl font-semibold text-white leading-snug">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm sm:text-[15px] text-white/80 leading-relaxed">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
