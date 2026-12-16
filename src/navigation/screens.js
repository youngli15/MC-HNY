import IntroScreen from '../screens/IntroScreen.jsx'
import PasswordScreen from '../screens/PasswordScreen.jsx'
import PresentScreen from '../screens/PresentScreen.jsx'
import GiftsScreen from '../screens/GiftsScreen.jsx'
import LetterScreen from '../screens/LetterScreen.jsx'
import MusicScreen from '../screens/MusicScreen.jsx'
import PicturesScreen from '../screens/PicturesScreen.jsx'

/**
 * Every page, in the order the visitor meets them.
 *   label     name shown in the "Pages" menu and on back buttons
 *   component what to draw
 *   back      (optional) where the back button leads
 *   private   (optional) true if the page shows your locked content (letter, photos, songs)
 *   miniPlayer (optional) small music controller: true = always, 'started' = once music has played
 */
export const SCREENS = {
  intro: { label: 'Intro', component: IntroScreen },
  password: { label: 'Password', component: PasswordScreen },
  present: { label: 'Present', component: PresentScreen },
  gifts: { label: 'Three gifts', component: GiftsScreen, miniPlayer: 'started' },
  music: { label: 'Music', component: MusicScreen, back: 'gifts', private: true },
  letter: { label: 'Letter', component: LetterScreen, back: 'gifts', miniPlayer: true, private: true },
  pictures: { label: 'Pictures', component: PicturesScreen, back: 'gifts', miniPlayer: true, private: true },
}

export const FIRST_SCREEN = 'intro'
