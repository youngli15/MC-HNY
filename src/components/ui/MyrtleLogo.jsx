import mark from '../../assets/images/myrtle-mark.svg'
import wordmark from '../../assets/images/myrtle-wordmark.svg'
import './MyrtleLogo.css'

/** The Myrtle star mark with the name under it. */
export default function MyrtleLogo() {
  return (
    <div className="myrtle">
      <img className="myrtle__mark" src={mark} alt="" width="1121" height="1010" />
      <img className="myrtle__name" src={wordmark} alt="Myrtle" width="455" height="104" />
    </div>
  )
}
