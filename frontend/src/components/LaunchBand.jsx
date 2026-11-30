import { Link } from 'react-router-dom';
import { ArrowRight, CalendarDays, MapPin, Sparkles, Video } from 'lucide-react';
import { googleCalendarUrl, LAUNCH_POSTER } from '../data/events';
import Reveal from './Reveal';

export const LAUNCH = {
  title: 'YasTalk App Phase One — Official Launch',
  slug: 'yastalk-app-phase-one-launch',
  summary: 'The day YasTalk Phase One meets the world, live in every launch language.',
  location: 'Nairobi, Kenya — venue announced soon',
  starts_at: '2027-01-20T10:00:00+03:00',
  ends_at: '2027-01-20T11:00:00+03:00',
};

const LIVE_LANGUAGES = [
  'Amharic',
  'Arabic',
  'English',
  'French',
  'Hausa',
  'Lingala',
  'Portuguese',
  'Spanish',
  'Swahili',
  'Yoruba',
  'Kinyarwanda',
  'Luganda',
  'Oromo',
  'Hindi',
  'Mandarin Chinese',
];

function daysToGo() {
  const ms = new Date(LAUNCH.starts_at).getTime() - Date.now();
  return Math.ceil(ms / 86_400_000);
}

// The launch announcement: poster, date, and an invitation in plain words.
export default function LaunchBand() {
  const days = daysToGo();
  const calendarUrl = googleCalendarUrl(LAUNCH);

  return (
    <section
      id="launch"
      aria-labelledby="launch-heading"
      className="relative isolate overflow-hidden bg-[#f6f1e4] px-5 py-20 sm:px-8 sm:py-28"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(50%_60%_at_88%_12%,rgba(39,177,180,0.22),transparent_70%),radial-gradient(45%_55%_at_10%_90%,rgba(21,154,92,0.18),transparent_70%),radial-gradient(30%_40%_at_50%_50%,rgba(242,182,50,0.14),transparent_70%)]"
      />

      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[1.08fr_0.92fr] lg:gap-16">
        <Reveal>
          <p className="inline-flex items-center gap-2 rounded-full border border-teal/25 bg-white/70 px-4 py-1.5 text-sm font-semibold text-teal">
            <Sparkles size={15} aria-hidden="true" /> You are invited · Phase One
          </p>

          <h2
            id="launch-heading"
            className="mt-6 font-display text-4xl font-semibold leading-[1.08] text-balance text-ink sm:text-5xl"
          >
            The day YasTalk
            <span className="block text-logo-gradient-deep">meets the world.</span>
          </h2>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink/75">
            On Wednesday, 20 January, we are holding the official launch of YasTalk App Phase One.
            It is a day for the people who made this possible and for everyone who has ever needed
            to be understood. We will show the live languages working, introduce the team, and
            listen to you.
          </p>

          <p className="mt-4 max-w-xl text-ink/70">
            The launch streams live on our social media platforms, pinned at the top of each page
            when we go on air. Invitations are being sent to guests, and the Nairobi venue will be
            announced here soon. Come as you are. There will be room for your questions.
          </p>

          <div className="mt-8 grid gap-3 sm:grid-cols-3">
            {[
              { Icon: CalendarDays, label: 'Wednesday', value: '20 January 2027' },
              { Icon: Video, label: 'Watch live', value: 'On our social media' },
              { Icon: MapPin, label: 'Nairobi, Kenya', value: 'Venue announced soon' },
            ].map(({ Icon, label, value }) => (
              <div key={label} className="rounded-2xl border border-ink/10 bg-white/75 p-4">
                <Icon size={18} className="text-teal" aria-hidden="true" />
                <p className="mt-2 text-sm text-ink/60">{label}</p>
                <p className="font-semibold text-ink">{value}</p>
              </div>
            ))}
          </div>

          <div className="mt-7">
            <p className="text-sm font-semibold uppercase tracking-wide text-ink/55">Live at the launch</p>
            <ul className="mt-2 flex flex-wrap gap-2">
              {LIVE_LANGUAGES.map((language) => (
                <li
                  key={language}
                  className="rounded-full border border-ink/15 bg-white/70 px-3 py-1 text-sm text-ink/80"
                >
                  {language}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3">
            <Link
              to={`/events/${LAUNCH.slug}`}
              className="inline-flex items-center gap-2 rounded-full bg-ink px-7 py-3.5 font-semibold text-paper transition-transform hover:scale-[1.02]"
            >
              See the launch <ArrowRight size={17} aria-hidden="true" />
            </Link>
            <a
              href={calendarUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-ink/25 px-6 py-3.5 font-semibold text-ink transition-colors hover:bg-white"
            >
              <CalendarDays size={17} aria-hidden="true" /> Add to calendar
            </a>
            {days > 0 && (
              <span className="rounded-full bg-gold/25 px-4 py-2 text-sm font-semibold text-ink">
                {days.toLocaleString('en-KE')} days to go
              </span>
            )}
          </div>
        </Reveal>

        <Reveal delay={0.1} className="justify-self-center lg:justify-self-end">
          <Link
            to={`/events/${LAUNCH.slug}`}
            className="group block w-[min(84vw,23rem)] rotate-1 rounded-[1.75rem] shadow-2xl shadow-ink/25 ring-1 ring-ink/10 transition-transform hover:rotate-0 hover:scale-[1.02] lg:rotate-2"
          >
            <img
              src={LAUNCH_POSTER}
              alt="Poster for the YasTalk App Phase One official launch on 20 January 2027 in Nairobi, streaming on our social platforms"
              width="1024"
              height="1536"
              loading="lazy"
              className="h-auto w-full rounded-[1.75rem] object-cover"
            />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
