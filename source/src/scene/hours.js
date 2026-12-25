import { blend, lab } from '../lib/colour.js'

// One lifetime of saving is drawn as one day. These are the inks at each age, and the ages in between are mixed.
// sky goes from the ring around the sun to the far corner. Pairs are the sunny side and the shaded side.
const day = [
  {
    age: 23, // sunrise
    sky: '#ffe9bb #ffd3a1 #fcb59a #ec97a6 #c886b6 #977dbf #6b74bb',
    sun: '#fff7df', cloud: '#ffe7d8',
    far: '#a98fc6 #7f70b1', snow: '#ffe9e2 #cdb6dc', near: '#6f71ad #545a97',
    mid: '#4b7a96 #3b6483', hill: '#2f8f77 #8ed39c #267a69', path: '#ffe2b0',
    earth: '#113f3c', leaf: '#247865 #1a5d54', pine: '#1b5c54 #13474a',
  },
  {
    age: 31, // morning
    sky: '#fff6cf #fbf1cf #d7efe1 #aee1ea #7fcde9 #4fb4e0 #2b97d0',
    sun: '#fffbe8', cloud: '#ffffff',
    far: '#a3c9e2 #7aaad0', snow: '#ffffff #d3e6f4', near: '#62a7bb #4689a4',
    mid: '#4fab8c #37917b', hill: '#3aa35c #a4dc70 #2f8e53', path: '#ffeab8',
    earth: '#10483a', leaf: '#2c8c4c #1e7142', pine: '#1b6d4c #13563f',
  },
  {
    age: 41, // noon
    sky: '#fffde8 #edf8ee #c4ebf5 #92d9f4 #5bc2ef #2aa6e3 #1087cb',
    sun: '#ffffff', cloud: '#ffffff',
    far: '#93c1e3 #6da2ce', snow: '#ffffff #cfe3f4', near: '#4ea19f #37868a',
    mid: '#58b16c #3b9760', hill: '#4cae4e #bde55f #3f9a48', path: '#fff0c4',
    earth: '#15503a', leaf: '#2f9444 #22783b', pine: '#207548 #165c3d',
  },
  {
    age: 51, // afternoon
    sky: '#fff8d2 #ffedab #f8dd90 #c9d9ae #86c5c8 #4aa4c8 #277bb0',
    sun: '#fffbe6', cloud: '#fff8e4',
    far: '#a6b9d0 #7f94b6', snow: '#fff9e6 #d3d3e0', near: '#6d9a94 #527c81',
    mid: '#7fa858 #5f8d50', hill: '#80ab40 #e5da5e #6d963c', path: '#fff0bd',
    earth: '#274a30', leaf: '#5b8b38 #467034', pine: '#3f7440 #315c39',
  },
  {
    age: 59, // golden hour
    sky: '#fff3bd #ffdb79 #ffbf55 #fb9b48 #ed7650 #cb5669 #944a83',
    sun: '#fffbe2', cloud: '#ffe9b8',
    far: '#d98e7c #ad687b', snow: '#ffe7c0 #dfa59b', near: '#a65e6e #80476b',
    mid: '#a5633f #834d42', hill: '#bd7030 #ffcb57 #a45e30', path: '#ffeab0',
    earth: '#4a2a2f', leaf: '#98502d #783c30', pine: '#7c3f33 #5f2f33',
  },
  {
    age: 66, // sunset
    sky: '#ffe796 #ffbd5b #ff8f49 #f3634c #cb4362 #923670 #592e70',
    sun: '#fff6cf', cloud: '#ffb98a',
    far: '#ae4a6d #7a3868', snow: '#ffbf93 #c36c80', near: '#793467 #572a5e',
    mid: '#6c2e54 #51244e', hill: '#8f3d49 #ffa253 #7a3247', path: '#ffd694',
    earth: '#38193a', leaf: '#6f2c4a #54213f', pine: '#5a2446 #431b3c',
  },
  {
    age: 72, // dusk
    sky: '#ffb985 #f08874 #c85f84 #904c90 #5f3f8e #3d357c #282a67',
    sun: '#ffe0b0', cloud: '#a4629a',
    far: '#5d4186 #463475', snow: '#c990b4 #8265a2', near: '#3f3070 #312861',
    mid: '#392b64 #2c2356', hill: '#4c3673 #9669ad #402e69', path: '#dcaabb',
    earth: '#211a46', leaf: '#3c2c66 #2f2457', pine: '#33285f #271f50',
  },
  {
    age: 79, // night
    sky: '#c3d3f2 #7e9ad6 #5371ba #38569a #283f80 #1c2e68 #132352',
    sun: '#fdf6dc', cloud: '#3b5796',
    far: '#2f4687 #233872', snow: '#a5bbe6 #6680bd', near: '#1f326b #18295b',
    mid: '#1a2d61 #132351', hill: '#263e78 #5f7ec0 #1f346a', path: '#b3c6ec',
    earth: '#0e1940', leaf: '#1d3166 #162756', pine: '#182a5c #11204c',
  },
]

const parsed = day.map((hour) =>
  Object.fromEntries(
    Object.entries(hour).map(([name, value]) => [name, name === 'age' ? value : value.split(' ').map(lab)]),
  ),
)

export function hourAt(age) {
  let i = 0
  while (i < parsed.length - 2 && age > parsed[i + 1].age) i++
  const [a, b] = [parsed[i], parsed[i + 1]]
  const t = Math.min(1, Math.max(0, (age - a.age) / (b.age - a.age)))
  const mixed = {}
  for (const name in a) if (name !== 'age') mixed[name] = a[name].map((c, n) => blend(c, b[name][n], t))
  return mixed
}
