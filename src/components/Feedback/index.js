// Write your React code here.
import './index.css'
import {Component} from 'react'

class Feedback extends Component {
  state = {isClick: false}

  render() {
    const {resources} = this.props
    const {isClick} = this.state
    const {emojis, loveEmojiUrl} = resources

    const onClickFun = () => {
      this.setState(prevState => ({
        isClick: !prevState.isClick,
      }))
    }

    const listItem = emojiItem => {
      const {id, name, imageUrl} = emojiItem
      return (
        <li className="emoji-list" key={id} onClick={onClickFun}>
          <img src={imageUrl} alt={name} />
          <p>{name}</p>
        </li>
      )
    }

    const question = () => (
      <>
        <h1>How satisfied are you with our customer support performance?</h1>
        <ul className="emoji-list-container">
          {emojis.map(emojiItem => listItem(emojiItem))}
        </ul>
      </>
    )

    const thankyou = () => (
      <>
        <img src={loveEmojiUrl} alt="love emoji" />
        <h1>Thank You!</h1>
        <p>
          We will use your feedback to improve our custumber suport performance
        </p>
      </>
    )

    return (
      <div className="bg-container">
        <div className="card-container">
          {isClick ? thankyou() : question()}
        </div>
      </div>
    )
  }
}

export default Feedback
