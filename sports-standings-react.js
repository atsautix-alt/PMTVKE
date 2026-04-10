document.addEventListener('DOMContentLoaded', () => {
  const rootElement = document.getElementById('sports-standings-root');
  if (!rootElement || !window.React || !window.ReactDOM) return;

  const { useEffect, useMemo, useRef, useState } = React;
  const API_KEY = '123';
  const leagueIds = {
    'Kenyan Premier League': 5098,
    'Premier League': 4328,
    'La Liga': 4335,
    Bundesliga: 4331,
    'Serie A': 4332,
    'Ligue 1': 4334,
    'CAF Champions League': 4480
  };

  const kenyaLogoMap = {
    'gor mahia': 'https://www.footballlogosandkits.com/uploads/6/3/8/0/63809551/published/logo-of-gor-mahia-f-c-min.png',
    'gor mahia fc': 'https://www.footballlogosandkits.com/uploads/6/3/8/0/63809551/published/logo-of-gor-mahia-f-c-min.png',
    'a f c leopards': 'https://www.footballlogosandkits.com/uploads/6/3/8/0/63809551/published/logo-of-a-f-c-leopards-min.png',
    'afc leopards': 'https://www.footballlogosandkits.com/uploads/6/3/8/0/63809551/published/logo-of-a-f-c-leopards-min.png',
    'afc leopards sc': 'https://www.footballlogosandkits.com/uploads/6/3/8/0/63809551/published/logo-of-a-f-c-leopards-min.png',
    'bandari': 'https://www.footballlogosandkits.com/uploads/6/3/8/0/63809551/published/logo-of-bandari-f-c-min.png',
    'bandari fc': 'https://www.footballlogosandkits.com/uploads/6/3/8/0/63809551/published/logo-of-bandari-f-c-min.png',
    'tusker': 'https://www.footballlogosandkits.com/uploads/6/3/8/0/63809551/published/logo-of-tusker-f-c-min.png',
    'tusker fc': 'https://www.footballlogosandkits.com/uploads/6/3/8/0/63809551/published/logo-of-tusker-f-c-min.png',
    'kakamega homeboyz': 'https://www.footballlogosandkits.com/uploads/6/3/8/0/63809551/published/logo-of-kakamega-homeboyz-f-c-min.png',
    'kakamega homeboyz fc': 'https://www.footballlogosandkits.com/uploads/6/3/8/0/63809551/published/logo-of-kakamega-homeboyz-f-c-min.png',
    'kenya commercial bank': 'https://www.footballlogosandkits.com/uploads/6/3/8/0/63809551/published/logo-of-kenya-commercial-bank-f-c-min.png',
    'kenya commercial bank fc': 'https://www.footballlogosandkits.com/uploads/6/3/8/0/63809551/published/logo-of-kenya-commercial-bank-f-c-min.png',
    'kcb': 'https://www.footballlogosandkits.com/uploads/6/3/8/0/63809551/published/logo-of-kenya-commercial-bank-f-c-min.png',
    'kenya police': 'https://www.footballlogosandkits.com/uploads/6/3/8/0/63809551/published/logo-of-kenya-police-f-c-min.png',
    'kenya police fc': 'https://www.footballlogosandkits.com/uploads/6/3/8/0/63809551/published/logo-of-kenya-police-f-c-min.png',
    shabana: 'https://www.footballlogosandkits.com/uploads/6/3/8/0/63809551/published/logo-of-shabana-f-c-min.png',
    'shabana fc': 'https://www.footballlogosandkits.com/uploads/6/3/8/0/63809551/published/logo-of-shabana-f-c-min.png',
    sofapaka: 'https://www.footballlogosandkits.com/uploads/6/3/8/0/63809551/published/logo-of-sofapaka-f-c-min.png',
    'sofapaka fc': 'https://www.footballlogosandkits.com/uploads/6/3/8/0/63809551/published/logo-of-sofapaka-f-c-min.png'
  };

  const leagueOrder = Object.keys(leagueIds);

  function normalizeTeamName(name) {
    return String(name || '')
      .toLowerCase()
      .replace(/&/g, ' and ')
      .replace(/\./g, ' ')
      .replace(/\([^)]*\)/g, ' ')
      .replace(/fc|sc|cf|club/g, ' ')
      .replace(/[^a-z0-9 ]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  async function fetchLeagueTable(leagueId) {
    const response = await fetch(`https://www.thesportsdb.com/api/v1/json/${API_KEY}/lookuptable.php?l=${leagueId}&s=2025-2026`);
    if (!response.ok) {
      throw new Error('Unable to fetch standings.');
    }

    const data = await response.json();
    return data.table || [];
  }

  async function fetchUpcomingFixtures(leagueId) {
    const response = await fetch(`https://www.thesportsdb.com/api/v1/json/${API_KEY}/eventsnextleague.php?id=${leagueId}`);
    if (!response.ok) {
      throw new Error('Unable to fetch fixtures.');
    }

    const data = await response.json();
    return data.events || [];
  }

  async function fetchTeamBadge(teamName) {
    const response = await fetch(`https://www.thesportsdb.com/api/v1/json/${API_KEY}/searchteams.php?t=${encodeURIComponent(teamName)}`);
    if (!response.ok) {
      return '';
    }

    const data = await response.json();
    return data.teams?.[0]?.strBadge || '';
  }

  function formatMatchDate(dateString, timeString) {
    if (!dateString) return 'Date TBC';
    const isoString = timeString ? `${dateString}T${timeString}` : `${dateString}T18:00:00`;
    const parsed = new Date(isoString);
    if (Number.isNaN(parsed.getTime())) return dateString;
    return parsed.toLocaleString('en-KE', {
      weekday: 'short',
      day: 'numeric',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit'
    });
  }

  function formatStatus(status) {
    if (!status) return 'Scheduled';
    if (status.toLowerCase() === 'match finished') return 'Full Time';
    return status;
  }

  function isLiveStatus(status) {
    return /live|in play|1st half|2nd half|halftime/i.test(status || '');
  }

  function initialsFromName(name) {
    return String(name || '')
      .split(' ')
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0])
      .join('')
      .toUpperCase();
  }

  function TeamBadge({ src, teamName, fallbackColors }) {
    if (src) {
      return (
        <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 p-1.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]">
          <img className="h-full w-full object-contain" src={src} alt={`${teamName} badge`} loading="lazy" />
        </span>
      );
    }

    const [from, to] = fallbackColors || ['#2b3340', '#0b1220'];
    return (
      <span
        className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 text-[11px] font-extrabold tracking-[0.18em] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]"
        style={{
          fontFamily: 'var(--display)',
          background: `linear-gradient(135deg, ${from} 0%, ${to} 100%)`
        }}
        aria-label={`${teamName} badge`}
      >
        {initialsFromName(teamName)}
      </span>
    );
  }

  function MovementPill({ position, previousPosition }) {
    let mode = 'stay';
    if (typeof previousPosition === 'number' && previousPosition > position) mode = 'up';
    if (typeof previousPosition === 'number' && previousPosition < position) mode = 'down';

    const config = {
      up: { className: 'bg-emerald-400/15 text-emerald-300', path: 'M10 5l4.5 6H5.5L10 5Z' },
      down: { className: 'bg-rose-500/15 text-rose-300', path: 'M10 15l-4.5-6h9L10 15Z' },
      stay: { className: 'bg-white/8 text-white/65', path: 'M5.5 10.5h9' }
    };

    const active = config[mode];

    return (
      <span className={`inline-flex h-6 w-6 items-center justify-center rounded-lg ${active.className}`}>
        <svg viewBox="0 0 20 20" className="h-3.5 w-3.5" fill="none" aria-hidden="true">
          <path d={active.path} fill="currentColor" stroke="currentColor" strokeWidth={mode === 'stay' ? '1.8' : '0'} strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
    );
  }

  function LoadingState() {
    return (
      <div className="grid gap-5">
        <div className="flex items-center justify-between rounded-[22px] border border-white/10 bg-white/[0.03] px-5 py-4">
          <div className="grid gap-2">
            <span className="h-3 w-28 rounded bg-white/10" />
            <span className="h-5 w-48 rounded bg-white/10" />
          </div>
          <div className="flex items-center gap-3 text-sm text-white/60">
            <span className="inline-flex h-5 w-5 animate-spin rounded-full border-2 border-white/10 border-t-[color:var(--gold)]" />
            Updating league desk...
          </div>
        </div>
        <div className="overflow-hidden rounded-[22px] border border-white/10 bg-white/[0.03]">
          <div className="grid gap-2 p-4">
            {Array.from({ length: 7 }).map((_, index) => (
              <span key={index} className="h-14 rounded-2xl bg-white/[0.04]" />
            ))}
          </div>
        </div>
      </div>
    );
  }

  function ErrorState({ message, onRetry }) {
    return (
      <div className="rounded-[22px] border border-rose-500/20 bg-rose-500/[0.06] p-5 text-white">
        <strong className="block text-lg font-black" style={{ fontFamily: 'var(--display)' }}>Standings unavailable</strong>
        <p className="mt-2 text-sm leading-7 text-white/72">{message}</p>
        <button
          className="mt-4 inline-flex min-h-11 items-center justify-center rounded-2xl border border-[color:var(--gold)]/35 bg-[color:var(--gold)]/10 px-4 text-sm font-bold text-white transition duration-300 hover:bg-[color:var(--gold)]/18"
          onClick={onRetry}
          type="button"
        >
          Try Again
        </button>
      </div>
    );
  }

  function StandingsApp() {
    const [selectedLeague, setSelectedLeague] = useState('Kenyan Premier League');
    const [tableRows, setTableRows] = useState([]);
    const [fixtures, setFixtures] = useState([]);
    const [badgeMap, setBadgeMap] = useState({});
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [transitionKey, setTransitionKey] = useState(0);
    const cacheRef = useRef({
      tables: {},
      fixtures: {},
      badges: {}
    });

    const activeLeagueId = leagueIds[selectedLeague];

    async function loadLeagueData(forceRefresh = false) {
      const tableCache = cacheRef.current.tables[selectedLeague];
      const fixtureCache = cacheRef.current.fixtures[selectedLeague];

      if (!forceRefresh && tableCache && fixtureCache) {
        setTableRows(tableCache);
        setFixtures(fixtureCache);
        setError('');
        setLoading(false);
        setTransitionKey((value) => value + 1);
        return;
      }

      setLoading(true);
      setError('');

      try {
        const [nextTable, nextFixtures] = await Promise.all([
          fetchLeagueTable(activeLeagueId),
          fetchUpcomingFixtures(activeLeagueId)
        ]);

        cacheRef.current.tables[selectedLeague] = nextTable;
        cacheRef.current.fixtures[selectedLeague] = nextFixtures;
        setTableRows(nextTable);
        setFixtures(nextFixtures);
        setTransitionKey((value) => value + 1);

        const teamsToResolve = new Set();
        nextTable.forEach((row) => {
          if (row.strTeam) teamsToResolve.add(row.strTeam);
        });
        nextFixtures.forEach((event) => {
          if (event.strHomeTeam) teamsToResolve.add(event.strHomeTeam);
          if (event.strAwayTeam) teamsToResolve.add(event.strAwayTeam);
        });

        const badgeEntries = await Promise.all(
          Array.from(teamsToResolve).map(async (teamName) => {
            const normalized = normalizeTeamName(teamName);
            if (cacheRef.current.badges[normalized]) {
              return [normalized, cacheRef.current.badges[normalized]];
            }

            const kenyaLogo = selectedLeague === 'Kenyan Premier League' ? kenyaLogoMap[normalized] || '' : '';
            if (kenyaLogo) {
              cacheRef.current.badges[normalized] = kenyaLogo;
              return [normalized, kenyaLogo];
            }

            const badge = await fetchTeamBadge(teamName);
            cacheRef.current.badges[normalized] = badge;
            return [normalized, badge];
          })
        );

        setBadgeMap((current) => ({
          ...current,
          ...Object.fromEntries(badgeEntries)
        }));
      } catch (fetchError) {
        setError(fetchError instanceof Error ? fetchError.message : 'Something went wrong while loading league data.');
      } finally {
        setLoading(false);
      }
    }

    useEffect(() => {
      loadLeagueData();
    }, [selectedLeague]);

    const summary = useMemo(() => {
      return {
        teams: tableRows.length,
        matches: Math.round(tableRows.reduce((sum, row) => sum + (Number(row.intPlayed) || 0), 0) / 2),
        points: tableRows.reduce((sum, row) => sum + (Number(row.intPoints) || 0), 0)
      };
    }, [tableRows]);

    const fixturesShown = fixtures.slice(0, 6);

    return (
      <div className="grid gap-5 text-white">
        <div
          className="grid gap-4 rounded-[22px] border border-white/10 p-4 shadow-[0_24px_60px_rgba(0,0,0,0.24)] md:grid-cols-[minmax(0,1fr)_320px] md:items-end md:p-5"
          style={{ background: 'linear-gradient(180deg, rgba(12, 21, 35, 0.86) 0%, rgba(8, 14, 24, 0.94) 100%)' }}
        >
          <div className="grid gap-4">
            <div className="grid gap-2">
              <span
                className="inline-flex w-max items-center rounded-xl border border-sky-400/20 bg-sky-400/10 px-3 py-1 text-[10px] font-extrabold uppercase tracking-[0.22em] text-sky-100"
                style={{ fontFamily: 'var(--display)' }}
              >
                League Standings
              </span>
              <div className="grid gap-2">
                <h3 className="text-[clamp(1.6rem,2vw,2.35rem)] font-black leading-[0.95] tracking-[-0.05em]" style={{ fontFamily: 'var(--display)' }}>
                  {selectedLeague}
                </h3>
                <p className="max-w-[62ch] text-sm leading-7 text-white/68">
                  Switch leagues to refresh the full table and next fixtures instantly, with live data flowing into the same PMTV sports styling.
                </p>
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-3">
              <div className="rounded-2xl border border-emerald-400/15 bg-emerald-400/8 px-4 py-3">
                <span className="block text-[10px] font-extrabold uppercase tracking-[0.2em] text-emerald-200/80" style={{ fontFamily: 'var(--display)' }}>Top Four</span>
                <strong className="mt-2 block text-2xl font-black text-white" style={{ fontFamily: 'var(--display)' }}>European Pace</strong>
              </div>
              <div className="rounded-2xl border border-sky-400/15 bg-sky-400/8 px-4 py-3">
                <span className="block text-[10px] font-extrabold uppercase tracking-[0.2em] text-sky-100/80" style={{ fontFamily: 'var(--display)' }}>Teams Tracked</span>
                <strong className="mt-2 block text-2xl font-black text-white" style={{ fontFamily: 'var(--display)' }}>{summary.teams || '--'}</strong>
              </div>
              <div className="rounded-2xl border border-rose-400/15 bg-rose-500/8 px-4 py-3">
                <span className="block text-[10px] font-extrabold uppercase tracking-[0.2em] text-rose-100/80" style={{ fontFamily: 'var(--display)' }}>League Points</span>
                <strong className="mt-2 block text-2xl font-black text-white" style={{ fontFamily: 'var(--display)' }}>{summary.points || '--'}</strong>
              </div>
            </div>
          </div>

          <div className="grid gap-3">
            <div className="grid gap-1 text-right">
              <span className="text-[10px] font-extrabold uppercase tracking-[0.2em]" style={{ fontFamily: 'var(--display)', color: 'var(--gold)' }}>
                Live League Desk
              </span>
              <span className="text-xs text-white/55">{summary.matches || '--'} matches tracked | Fixtures refresh with every league switch</span>
            </div>

            <label className="relative block">
              <span className="mb-2 block text-[10px] font-extrabold uppercase tracking-[0.2em] text-white/56" style={{ fontFamily: 'var(--display)' }}>
                Select League
              </span>
              <select
                value={selectedLeague}
                onChange={(event) => setSelectedLeague(event.target.value)}
                className="w-full appearance-none rounded-2xl border border-white/10 px-4 py-3 pr-12 text-sm font-semibold text-white outline-none transition duration-300 hover:border-amber-300/40 focus:border-amber-300/50 focus:bg-white/[0.08]"
                style={{ background: 'linear-gradient(180deg, rgba(255, 255, 255, 0.06) 0%, rgba(255, 255, 255, 0.03) 100%)' }}
              >
                {leagueOrder.map((league) => (
                  <option key={league} value={league} className="bg-slate-950 text-white">
                    {league}
                  </option>
                ))}
              </select>
              <span className="pointer-events-none absolute right-4 top-[40px] inline-flex h-5 w-5 items-center justify-center text-white/70">
                <svg viewBox="0 0 20 20" fill="none" className="h-4 w-4">
                  <path d="M5 7.5L10 12.5L15 7.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
            </label>
          </div>
        </div>

        {loading ? (
          <LoadingState />
        ) : error ? (
          <ErrorState message={error} onRetry={() => loadLeagueData(true)} />
        ) : (
          <div key={transitionKey} className="sports-standings-fade grid gap-5">
            <div
              className="overflow-hidden rounded-[22px] border border-white/10 shadow-[0_28px_70px_rgba(0,0,0,0.28)]"
              style={{ background: 'linear-gradient(180deg, rgba(9, 16, 27, 0.82) 0%, rgba(6, 10, 18, 0.96) 100%)' }}
            >
              <div className="overflow-x-auto">
                <table className="w-full border-collapse" style={{ minWidth: '980px' }}>
                  <thead className="sticky top-0 z-10">
                    <tr className="border-b border-white/10 bg-[#0b1522]/95 backdrop-blur">
                      {['Pos', 'Team', 'P', 'W', 'D', 'L', 'GD', 'Pts'].map((label) => (
                        <th
                          key={label}
                          className={`px-4 py-4 text-left text-[10px] font-extrabold uppercase tracking-[0.22em] text-white/52 ${label === 'Pts' ? 'text-right' : ''}`}
                          style={{ fontFamily: 'var(--display)' }}
                        >
                          {label}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {tableRows.map((row, index) => {
                      const position = Number(row.intRank || index + 1);
                      const badgeKey = normalizeTeamName(row.strTeam);
                      const isTop = position <= 4;
                      const isBottom = position > Math.max(tableRows.length - 3, 4);
                      const rowAccent = isTop ? 'border-l-4 border-emerald-400' : isBottom ? 'border-l-4 border-rose-500' : 'border-l-4 border-transparent';
                      const badge = badgeMap[badgeKey] || '';
                      const goalDifference = row.intGoalDifference ?? row.intGoalsDifference ?? '0';
                      const fallbackColors = isTop ? ['#22c55e', '#0f5132'] : isBottom ? ['#ef4444', '#7f1d1d'] : ['#273447', '#0a1220'];

                      return (
                        <tr key={`${row.strTeam}-${position}`} className={`${rowAccent} border-b border-white/6 transition duration-300 hover:bg-white/[0.05]`}>
                          <td className="px-4 py-4">
                            <div className="flex items-center gap-3">
                              <MovementPill position={position} previousPosition={Number(row.intRankPrevious || row.intLastRank || row.intRank || position)} />
                              <span className="text-sm font-bold text-white/92">{position}</span>
                            </div>
                          </td>
                          <td className="px-4 py-4">
                            <div className="flex min-w-[250px] items-center gap-3">
                              <TeamBadge src={badge} teamName={row.strTeam} fallbackColors={fallbackColors} />
                              <div className="grid gap-0.5">
                                <strong className="text-sm font-bold text-white">{row.strTeam}</strong>
                                <span className="text-[11px] uppercase tracking-[0.18em] text-white/42" style={{ fontFamily: 'var(--display)' }}>
                                  {isTop ? 'Top Four Pace' : isBottom ? 'Relegation Zone' : 'League Battle'}
                                </span>
                              </div>
                            </div>
                          </td>
                          <td className="px-4 py-4 text-sm text-white/82">{row.intPlayed}</td>
                          <td className="px-4 py-4 text-sm text-white/82">{row.intWin}</td>
                          <td className="px-4 py-4 text-sm text-white/82">{row.intDraw}</td>
                          <td className="px-4 py-4 text-sm text-white/82">{row.intLoss}</td>
                          <td className="px-4 py-4 text-sm font-semibold text-white/88">{Number(goalDifference) > 0 ? `+${goalDifference}` : goalDifference}</td>
                          <td className="px-4 py-4 text-right text-sm font-black" style={{ fontFamily: 'var(--display)', color: 'var(--gold)' }}>
                            {row.intPoints}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>

            <section
              className="rounded-[22px] border border-white/10 p-4 shadow-[0_24px_50px_rgba(0,0,0,0.22)]"
              style={{ background: 'linear-gradient(180deg, rgba(11, 19, 30, 0.88) 0%, rgba(7, 12, 22, 0.94) 100%)' }}
            >
              <div className="mb-4 flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
                <div className="grid gap-1">
                  <span className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-sky-200/70" style={{ fontFamily: 'var(--display)' }}>Upcoming Fixtures</span>
                  <h4 className="text-2xl font-black text-white" style={{ fontFamily: 'var(--display)' }}>Next matches in {selectedLeague}</h4>
                </div>
                <p className="max-w-[48ch] text-sm leading-7 text-white/62">Every time you switch leagues, the fixtures lane updates too, keeping the standings and match calendar in sync.</p>
              </div>

              <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
                {fixturesShown.map((event) => {
                  const homeKey = normalizeTeamName(event.strHomeTeam);
                  const awayKey = normalizeTeamName(event.strAwayTeam);
                  const homeBadge = badgeMap[homeKey] || '';
                  const awayBadge = badgeMap[awayKey] || '';
                  const live = isLiveStatus(event.strStatus);

                  return (
                    <article key={event.idEvent || `${event.strHomeTeam}-${event.strAwayTeam}-${event.dateEvent}`} className="rounded-[20px] border border-white/10 bg-white/[0.03] p-4 transition duration-300 hover:-translate-y-1 hover:bg-white/[0.05]">
                      <div className="flex items-start justify-between gap-3">
                        <div className="grid gap-1">
                          <span className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-white/42" style={{ fontFamily: 'var(--display)' }}>
                            {formatMatchDate(event.dateEvent, event.strTime)}
                          </span>
                          <strong className="text-sm text-white/84">{formatStatus(event.strStatus)}</strong>
                        </div>
                        {live ? (
                          <span className="inline-flex min-h-7 items-center rounded-xl border border-rose-500/25 bg-rose-500/14 px-2.5 text-[10px] font-extrabold uppercase tracking-[0.18em] text-rose-100" style={{ fontFamily: 'var(--display)' }}>
                            Live
                          </span>
                        ) : null}
                      </div>

                      <div className="mt-4 grid gap-3">
                        <div className="flex items-center justify-between gap-3">
                          <div className="flex min-w-0 items-center gap-3">
                            <TeamBadge src={homeBadge} teamName={event.strHomeTeam} fallbackColors={['#16a34a', '#0f5132']} />
                            <span className="truncate text-sm font-bold text-white">{event.strHomeTeam}</span>
                          </div>
                          <span className="text-xs uppercase tracking-[0.18em] text-white/34" style={{ fontFamily: 'var(--display)' }}>Home</span>
                        </div>
                        <div className="flex items-center justify-between gap-3">
                          <div className="flex min-w-0 items-center gap-3">
                            <TeamBadge src={awayBadge} teamName={event.strAwayTeam} fallbackColors={['#1d4ed8', '#111827']} />
                            <span className="truncate text-sm font-bold text-white">{event.strAwayTeam}</span>
                          </div>
                          <span className="text-xs uppercase tracking-[0.18em] text-white/34" style={{ fontFamily: 'var(--display)' }}>Away</span>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>
          </div>
        )}
      </div>
    );
  }

  ReactDOM.createRoot(rootElement).render(<StandingsApp />);
});
