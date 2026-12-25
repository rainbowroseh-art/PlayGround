// Headless balance + smoke test for the shared match simulation.
import { MatchSim, makeSoloRoster, CONFIG, OBSTACLES, pointInObstacle } from '../src/sim.js';

function run(seedLabel) {
  const roster = makeSoloRoster('Tester').map((p) => ({ ...p, isBot: true }));
  const sim = new MatchSim(roster);
  sim.start();
  let steps = 0;
  let events = { bank: 0, snare: 0, snag: 0, golden: 0, overtime: 0, pickup: 0 };
  let invalid = 0;
  while (sim.status === 'playing' && steps < 30 * 400) {
    sim.tick(1 / 30);
    steps++;
    for (const ev of sim.drainEvents()) events[ev.type] = (events[ev.type] || 0) + 1;
    for (const id of sim.order) {
      const p = sim.players[id];
      if (!Number.isFinite(p.x) || !Number.isFinite(p.z) || Math.abs(p.x) > CONFIG.halfW + 0.01 || Math.abs(p.z) > CONFIG.halfD + 0.01) invalid++;
      if (pointInObstacle(p.x, p.z, 0.3)) invalid++;
    }
  }
  return { label: seedLabel, time: sim.elapsed.toFixed(1), scores: sim.score, winner: sim.winner, steps, events, invalid };
}

const runs = [];
for (let i = 0; i < 12; i++) runs.push(run('r' + i));
console.table(runs.map(({ steps, ...r }) => ({ ...r, scores: `${r.scores.cats}-${r.scores.dogs}`, events: JSON.stringify(r.events) })));

// Local player input + yarn snare sanity check.
const roster = makeSoloRoster('Tester');
const sim = new MatchSim(roster);
sim.start();
const you = sim.players.you;
sim.setInput('you', 1, 0, false, false);
for (let i = 0; i < 60; i++) sim.tick(1 / 30);
console.log('Player moved to', you.x.toFixed(2), you.z.toFixed(2), '(expected x > spawn x)');
if (you.x <= -7) throw new Error('Player did not move');
console.log('OK');
