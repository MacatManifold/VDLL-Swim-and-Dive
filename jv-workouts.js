// JV workouts, laid over the shared schedule in season-data.js. Load this file right after it.
//
// - Dates, day titles, meets and yardage targets stay in season-data.js, for JV and Varsity alike.
// - This file holds only what is JV's own: each day's workout and, where it differs, its focus line (`detail`).
// - Loaded on JV and Home. The Varsity page doesn't load it, so nothing here shows up there.
//
// To add a day, use its date as the key. A workout can have warmup, drills, mainSet, activity, cooldown and
// notes; the section distances should add up to that day's yardage target in season-data.js.
if (window.SEASON && !window.SEASON_VARSITY) {
// Mon–Thu warmup in the technique phase: a shorter version of the meet warmup, with its own last set.
const techWarmup = last => ({distance:800, sets:['300 choice','200 kick on back','200 freestyle',last]});
const MEET_WARMUP = {distance:1000, sets:['400 choice','300 kick on back','200 freestyle','4×25 from a dive (cleared swimmers only, everyone else pushes off the wall)']};
const EASY_300 = {distance:300, sets:['300 easy, any stroke']};
const EASY_200 = {distance:200, sets:['200 easy, any stroke']};
const EASY_100 = {distance:100, sets:['100 easy, any stroke']};

const JV_DAYS = {
  // ── WEEK 1 — Tryouts ─────────────────────────────────
  '2027-02-08': {
    detail:'All four strokes, kick evaluation, smooth 100 IM',
    workout:{
      warmup:{distance:600, sets:['200 choice','100 kick on back','200 freestyle, resting at the wall when needed','4×25 freestyle, pushing off the wall']},
      drills:{distance:300, sets:[
        '12×25 @ 1:00, three of each:',
        'Fly: body dolphin, arms at your sides. Press the chest down and let the hips follow',
        'Back: kick on your back, arms at your sides. Head still, hips up',
        'Breast: breaststroke kick on your back, arms at your sides. Turn the feet out, snap the legs together, then glide',
        'Free: kick on one side, bottom arm reaching forward. Switch sides halfway']},
      mainSet:{distance:900, sets:[
        '8×25 kick @ 1:00, no board, two of each: fly, back, breast, free',
        '16×25 @ :45, four in a row of each stroke: fly, back, breast, free. Start easy and long, last one a little faster',
        '100 easy @ 2:30, any stroke',
        '100 easy backstroke @ 3:00',
        '100 IM @ 3:00, smooth and not timed']},
      cooldown:EASY_200,
    }
  },
  '2027-02-09': {
    detail:'Arm drills, one timed 50 of each stroke, relay audition',
    workout:{
      warmup:{distance:700, sets:['300 choice, resting at the wall when needed','100 kick on back','200 freestyle','4×25 freestyle, pushing off the wall and building to a medium pace']},
      drills:{distance:400, sets:[
        '16×25 @ :50, four of each:',
        'Fly: single-arm, other arm reaching forward. Two right, two left',
        'Back: single-arm, other arm at your side. Two right, two left',
        'Breast: arms with a light flutter kick. Keep the hands in front of the shoulders',
        'Free: catch-up. One hand touches the other in front before the next pull']},
      mainSet:{distance:800, sets:[
        'Once for each stroke (fly, back, breast, free): 50 timed @ 2:00, strong but controlled, then 100 easy @ 3:00',
        '4×25 freestyle @ 1:30, dive check, one at a time per lane',
        '50 easy @ 1:30',
        'Relay audition: 50 freestyle, fast and timed']},
      cooldown:{distance:200, sets:['200 easy, switching between free and back every 25']},
    }
  },
  '2027-02-10': {
    detail:'Timing drills, short repeats of each stroke, full 50s',
    workout:{
      warmup:{distance:800, sets:['300 choice','200 kick on back','200 freestyle','4×25 freestyle, from a dive if you were cleared on Tuesday']},
      drills:{distance:400, sets:[
        '16×25 @ :50, four of each:',
        'Fly: two strokes right arm, two strokes left arm, two full strokes. Repeat',
        'Back: six kicks on one side, one stroke to roll over, six kicks on the other side',
        'Breast: two kicks for every pull. Hold the glide after each kick',
        'Free: six kicks on one side, three strokes, six kicks on the other side']},
      mainSet:{distance:700, sets:[
        '16×25 full stroke @ :45, four in a row of each: back, breast, fly, free. Comfortable pace',
        '100 easy @ 2:30, any stroke',
        '4×50 @ 2:00, one of each stroke, comfortable pace']},
      cooldown:EASY_200,
      notes:'Aim to make the fourth 25 of each stroke look just like the first.',
    }
  },
  '2027-02-11': {
    workout:{
      warmup:{distance:900, sets:['400 choice','200 kick on back','200 freestyle','4×25 freestyle, from a dive if you are cleared']},
      drills:{distance:300, sets:[
        '12×25 @ 1:00, six each of the two strokes your coach gives you',
        'For each stroke: two of Monday\'s drill, two of Tuesday\'s, two of Wednesday\'s']},
      mainSet:{distance:800, sets:[
        '12×25 full stroke @ :45, same two strokes as the drills, six of each',
        '4×50 @ 2:00, one of each stroke. Fast for the first 10 yards and through the turn, easy the rest. Dive only if you are cleared, and start backstroke from the water',
        '100 IM @ 3:00, smooth and not timed',
        '100 easy @ 2:30',
        '50 of your best stroke @ 2:00, timed',
        '50 easy @ 1:30']},
      cooldown:EASY_200,
      notes:'The roster is posted after practice.',
    }
  },
  '2027-02-12': {
    workout:{
      warmup:MEET_WARMUP,
      mainSet:{distance:200, sets:['4×50 kick @ 1:45. Race a partner on the last one']},
      activity:{distance:100, sets:['Welcome relays! Four races with mixed teams, 25 per swimmer in each: freestyle, kick with a board, medley, then swimmers\' choice']},
      cooldown:EASY_100,
    }
  },

  // ── WEEK 2 — Technique (no practice Mon Feb 15) ──────
  '2027-02-16': {
    workout:{
      warmup:techWarmup('4×25 freestyle, building to a medium pace'),
      drills:{distance:600, sets:[
        '8×25 body dolphin with fins @ 1:00, arms at your sides. Four on the front, four on the back. Press the chest and let the hips follow',
        '8×25 single-arm fly with fins @ :50, other arm reaching forward. Four right, four left. Breathe to the side',
        '8×25 @ :50: two strokes right arm, two left arm, two full strokes. One kick as the hands enter, one as they finish']},
      mainSet:{distance:900, sets:[
        '12×25 @ :45, odd ones full-stroke fly, even ones easy freestyle. Breathe every other stroke. If the fly falls apart, finish in freestyle',
        '4×50 @ 1:15 as 25 fly / 25 free',
        '4×50 freestyle @ 1:00, easy, with three dolphin kicks off every wall',
        '4×50 dolphin kick @ 1:45, with a board or on your back']},
      cooldown:EASY_300,
      notes:'Two kicks per stroke, a body that rolls like a wave, and a low, early breath. Bring fins and a kickboard.',
    }
  },
  '2027-02-17': {
    workout:{
      warmup:techWarmup('4×25, one of each stroke in IM order'),
      drills:{distance:400, sets:[
        '16×25 @ :50, four of each in IM order:',
        'Fly: single-arm, two right and two left',
        'Back: six kicks on one side, one stroke to roll over, six kicks on the other side',
        'Breast: two kicks for every pull',
        'Free: catch-up']},
      mainSet:{distance:1200, sets:[
        '8×50 turns @ 1:30, two of each:',
        'Fly to back: two-hand touch, leave the wall on your back',
        'Back to breast: touch while still on your back, leave on your front',
        'Breast to free: two-hand touch, leave on your front',
        'Free to free: flip turn',
        '4×75 @ 2:00, odd ones fly/back/breast, even ones back/breast/free',
        '3×100 IM @ 2:45, smooth. Single-arm fly is fine',
        '4×50 freestyle @ 1:00, easy']},
      cooldown:EASY_300,
      notes:'Learn the IM order (fly, back, breast, free) and a legal turn between each stroke.',
    }
  },
  '2027-02-18': {
    workout:{
      warmup:techWarmup('4×25 freestyle, from a dive if you are cleared'),
      drills:{distance:400, sets:[
        '16×25 @ :50, four of each:',
        'Fly: two strokes right arm, two left arm, two full strokes',
        'Back: single-arm, other arm at your side, two right and two left',
        'Breast: arms with a light flutter kick',
        'Free: six kicks on one side, three strokes, six kicks on the other side']},
      mainSet:{distance:1200, sets:[
        '8×25 turns @ 1:00, starting mid-pool: swim in, turn, swim back out. Two of each stroke',
        '4×50 @ 1:20, one of each stroke, with a strong push off the turn',
        '8×25 starts @ 1:30, one swimmer per lane at a time: four freestyle, two fly, two backstroke from the water. Hold a tight streamline, come up swimming, then go easy',
        '4×50 relay handoffs in teams of four. Go only after the incoming swimmer touches. Start slow, then add speed',
        '8×50 easy freestyle @ 1:00, streamline off every wall']},
      cooldown:EASY_300,
      notes:'Dive only if your coach has cleared you. Everyone else pushes off the wall.',
    }
  },
  '2027-02-19': {
    workout:{
      warmup:MEET_WARMUP,
      mainSet:{distance:200, sets:['8×25 drill circuit @ 1:00, two of each stroke. Pick your favorite drill from the week']},
      activity:{distance:100, sets:['Blind swim game: 4×25 freestyle with eyes closed, one swimmer per lane at a time. The straightest line and closest stroke-count guess win']},
      cooldown:EASY_100,
      notes:'In the blind swim, go slowly. A teammate at the wall taps you before you reach it.',
    }
  },

  // ── WEEK 3 — Technique ───────────────────────────────
  '2027-02-22': {
    workout:{
      warmup:techWarmup('4×25 freestyle, holding a streamline until you slow down'),
      drills:{distance:500, sets:[
        '8×25 streamline kick @ 1:00, four on the front and four on the back. Arms squeeze the ears. Breathe whenever you need to',
        '8×25 kick on one side with fins @ 1:00, bottom arm reaching forward. Four right, four left',
        '4×25 @ :50: six kicks on one side, three strokes, six kicks on the other side']},
      mainSet:{distance:800, sets:[
        '6×50 kick with a board @ 1:45, odd ones flutter kick, even ones choice',
        '6×50 freestyle @ 1:00. Count strokes and try to hold the same number',
        '4×50 backstroke @ 1:15, hips up and head still']},
      cooldown:EASY_300,
      notes:'Long, balanced and tight off every wall. Bring fins and a kickboard.',
    }
  },
  '2027-02-23': {
    workout:{
      warmup:techWarmup('4×25 freestyle, building to a medium pace'),
      drills:{distance:600, sets:[
        '8×25 front scull with a light kick @ 1:00. Hands sweep in and out in front, elbows high',
        '8×25 catch-up @ :50. One hand touches the other before the next pull',
        '8×25 closed-fist freestyle @ :50. Feel the forearm hold the water']},
      mainSet:{distance:800, sets:[
        '6×50 freestyle with paddles @ 1:05, easy. No paddles or a sore shoulder? Swim without them',
        '4×50 @ 1:00 as 25 closed fist / 25 open hand',
        '3×100 freestyle @ 2:10, smooth, same stroke count on every 25']},
      cooldown:EASY_300,
      notes:'Get your forearm facing the wall behind you early, with a high elbow, before you pull. Bring paddles.',
    }
  },
  '2027-02-24': {
    workout:{
      warmup:techWarmup('4×25 backstroke, easy'),
      drills:{distance:600, sets:[
        '8×25 kick on your back with fins @ 1:00, arms at your sides. Roll the shoulders side to side while the head stays still',
        '8×25 with fins @ :50: six kicks on one side, one stroke to roll over, six kicks on the other side',
        '8×25 single-arm @ :50, other arm at your side. Four right, four left']},
      mainSet:{distance:800, sets:[
        '6×50 backstroke @ 1:15, smooth',
        '8×25 backstroke @ :45, with a streamline kick off every wall',
        '4×50 backstroke @ 1:20. Count strokes from the flags to the wall, then use that count for the flip turn and the finish',
        '100 easy freestyle @ 2:30']},
      cooldown:EASY_300,
      notes:'Still head, rolling shoulders, little finger enters first, bent elbow under the water. Bring fins.',
    }
  },
  '2027-02-25': {
    workout:{
      warmup:techWarmup('4×25 breaststroke, easy'),
      drills:{distance:600, sets:[
        '8×25 breaststroke kick on your back @ 1:00, arms at your sides. Knees stay under the water and close together, feet turn out',
        '8×25 arms with a light flutter kick @ :50. Hands stay in front of the shoulders',
        '8×25 two kicks for every pull @ 1:00. Hold the glide']},
      mainSet:{distance:800, sets:[
        '8×25 pullouts @ 1:00. Off the wall: streamline, one pull to the hips, one kick back to streamline, then come up swimming. Swim the rest easy',
        '6×50 breaststroke @ 1:20. Pull, breathe, kick, glide',
        '4×50 @ 1:10 as 25 breast / 25 free',
        '100 easy freestyle @ 2:30']},
      cooldown:EASY_300,
      notes:'Narrow kick, quick hands, and a glide on every stroke.',
    }
  },
  '2027-02-26': {
    detail:'Meet warmup 1000 · pull set · glide contest',
    workout:{
      warmup:MEET_WARMUP,
      mainSet:{distance:200, sets:['4×50 freestyle with a pull buoy @ 1:15, easy']},
      activity:{distance:100, sets:['Glide contest: 4×25, one swimmer per lane at a time. Push off in a streamline and glide with no kick, then swim in easy. The longest glide wins']},
      cooldown:EASY_100,
      notes:'In the glide contest, come up as soon as you slow down. Bring a pull buoy.',
    }
  },
};

const dateKey = (mon, di) => {
  const d = new Date(mon); d.setDate(d.getDate() + di);
  return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
};
window.SEASON_VARSITY = window.SEASON;
window.SEASON = {
  ...window.SEASON,
  weeks: window.SEASON.weeks.map(wk => ({ ...wk, days: wk.days.map((day, di) => ({ ...day, ...JV_DAYS[dateKey(wk.mon, di)] })) })),
};
}
