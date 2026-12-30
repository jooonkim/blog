import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Seoul Transit Heat Map',
  description: 'An interactive map of estimated subway and walking travel times across Seoul from Sajikdan.',
  alternates: { canonical: '/seoul-transit' },
};

export default function SeoulTransitPage() {
  return (
    <article className="space-y-5">
      <h1 className="text-3xl font-semibold">Seoul Transit Heat Map</h1>
      <p>
        What does Seoul look like when distance is measured in minutes?
        Starting at Sajikdan (사직단), the map estimates walking and subway
        travel times. Trips can begin at nearby stations, including
        Gyeongbokgung (Line 3) and Gwanghwamun (Line 5).
      </p>
      <iframe
        src="/seoul-transit-map.html"
        title="Interactive Seoul transit-time map"
        style={{
          display: 'block',
          border: 0,
          width: 'min(850px, calc(100vw - 20px))',
          height: 'min(780px, calc(85vw + 100px))',
          marginLeft: '50%',
          transform: 'translateX(-50%)',
        }}
      />
      <p className="text-sm">
        <a className="underline" href="/seoul-transit-map.html" target="_blank" rel="noreferrer">
          Open the map in a separate tab
        </a>
      </p>
      <h2 className="text-xl font-semibold">How it works</h2>
      <p>
        Each colored cell uses a modeled shortest journey, allowing time to
        walk to a station, wait for a train, travel and walk from the destination
        station. The two highlighted subway lines are shown approximately.
        The model uses historical rail travel times and station coordinates.
        It does not include live disruptions, newer extensions missing from the
        source data, or bus routes, which can be faster for some destinations.
        Treat the results as rough estimates rather than routing advice.
      </p>
      <p className="text-sm text-gray-600 dark:text-gray-400">
        Data: <a className="underline" href="https://github.com/chanyou/open-seoul-subway">Open Seoul Subway</a>,{' '}
        <a className="underline" href="https://github.com/southkorea/seoul-maps">Seoul Maps</a> (KOSTAT 2013), and{' '}
        <a className="underline" href="https://github.com/gshark1348/railtype_korea">railtype_korea</a> (Han River geometry).
      </p>
    </article>
  );
}
