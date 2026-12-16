/**
 * Everything you are likely to edit lives here: settings and on-screen text.
 * Save the file and the browser updates by itself.
 * (Fonts are in src/fonts/fonts.css. Colors are in src/styles/tokens.css.)
 */

export const settings = {
  // The password is NOT here. It is in the file password.txt (next to package.json).
  // It also locks and unlocks your photos, letter and songs, so keep that file private.

  // Taps needed to open the present: the days from January 1 to December 25.
  // Tip: set this to 10 while testing, then change it back.
  tapsToUnlock: 358,

  // How much the counter goes up with each tap. 1 = every tap counts once.
  // With 2, the present opens after 179 taps.
  countPerTap: 1,

  // Shows the "Pages" menu so you can jump around while building.
  // It only ever appears on your own computer (npm run dev), never on the finished website.
  showDevTools: true,

  snow: {
    // 1 = normal. 0.5 = light snow. 1.5 = heavy snow.
    density: 1,
  },
}

export const content = {
  intro: {
    title: 'for bibi',
    buttonLabel: 'Open', // read aloud by screen readers, not shown
  },
  password: {
    title: 'Enter the password', // read aloud by screen readers, not shown
    heading: 'enter the secret password for your gift',
    label: 'Password',
    placeholder: 'Sikritttttt',
    button: 'Unlock',
    unlocked: 'Ayunnn!!🥰',
    errors: {
      empty: 'Haluhhhh malii ung password😥',
      wrong: 'Ahy mali ang passwordd😆😆😆',
    },
    footer: 'Merri Christmas and Happy New Yir!🥰',
  },
  present: {
    title: 'Regalo mo po',
    button: 'Tap the present', // read aloud by screen readers
    progressLabel: 'Unwrapping progress',
    message: 'Tap the present to unwrap it',
    // Messages that appear along the way. `at` is a share of the taps: 0.5 = halfway.
    cheers: [
      { at: 0.1, text: '👀💝💝💝' },
      { at: 0.25, text: 'malapit naaaa😆' },
      { at: 0.5, text: 'kalahati na🫣!' },
      { at: 0.75, text: 'kaya pa??? HAHAHAHAHAHA' },
      { at: 0.92, text: 'Okay, malapit na💝.' },
    ],
    done: 'Here it comes!',
  },
  gifts: {
    title: 'Choose your gift', // shown on the gift page and on the tag of each gift
    mystery: '???', // on the tag of a wrapped gift
    // The line under the title
    message: 'Pili kana jan kahit ano HAHAHAHA (tip: ung red muna bago ung green)',
    opening: 'Let’s see what’s inside…',
    found: 'wow meron syang {name}! ', // {name} = the gift's title
    someOpen: 'Open another, or tap an opened one to go inside.',
    allOpen: 'All three are yours. Check mo na sila HAHAHAHAHA',
    // Read aloud by screen readers
    itemName: 'Mystery gift',
    enterLabel: 'Go inside',
    dockLabel: 'Your opened gifts',
  },
  // The three gift pages. Each title is also the name revealed on its tag.
  music: {
    title: 'Music',

    // The sweet note at the top of the page
    note: 'A few little songs for you. Para maiyak ka habang nagbabasa😆.',

    // Your playlist, top to bottom.
    // To use your own song: put the file in src/assets/music, then write its name in `file`.
    //   title   song name
    //   artist  optional, remove the line to hide it
    //   file    for example 'my-song.mp3'
    //   cover   optional picture in the same folder, for example 'my-cover.jpg'
    tracks: [
      { title: 'The Only Exception', artist: 'Paramore', file: 'Paramore_ The Only Exception [OFFICIAL VIDEO](MP3_320K).mp3', cover: 'The only exception cover photo.jpeg' },
      { title: 'Those Eyes', artist: 'New West', file: 'New West - Those Eyes(MP3_320K).mp3', cover: 'Those Eyes cover photo.jpeg' },
      { title: 'Dandelions', artist: 'Ruth B.', file: 'Ruth B. - Dandelions (Audio)(MP3_320K).mp3', cover: 'dandelions cover photo.jpg' },
      { title: 'Last Night on Earth', artist: 'Green Day', file: 'Last Night on Earth(MP3_320K).mp3', cover: 'Last night on earth cover photo.jpeg' },
    ],

    playlistTitle: 'Your playlist',
    empty: 'No songs yet.',
    missing: 'This song can’t play. Check the file {file}', // {file} = the file name

    // Read aloud by screen readers
    playerLabel: 'Music player',
    miniLabel: 'Music controls', // the small controller in the corner
    progressLabel: 'Position in the song',
    play: 'Play',
    pause: 'Pause',
    previous: 'Previous song',
    next: 'Next song',
    nowPlaying: 'Playing now',
    selected: 'Selected',
  },
  // The words of the letter itself are in letter.js
  letter: {
    title: 'Letter',
    open: 'Open',
    next: 'Next',
    previous: 'Previous',
    pageOf: 'Page {page} of {total}',
    coverCount: '{total} pages',
    // Read aloud by screen readers
    bookLabel: 'Your letter',
    openLabel: 'Open the book',
    nextLabel: 'Next page',
    previousLabel: 'Previous page',
    empty: 'The letter has no pages yet. Add some in src/content/letter.js.',
  },
  pictures: {
    title: 'Pictures',
    photoLabel: 'Photo {n} of {total}', // under the picture counter
    endLabel: 'One last note',
    previousLabel: 'Previous photo',
    nextLabel: 'Next photo',
    feedLabel: 'Feed view',
    gridLabel: 'Grid view',
    switchLabel: 'Change view',
    openLabel: 'Open photo {n}', // on each tile of the grid
    empty: 'There are no photos yet. Add some in src/content/pictures.js.',
    missing: 'Can’t find the photo {file}', // shown in place of a photo whose file is missing
  },
}
