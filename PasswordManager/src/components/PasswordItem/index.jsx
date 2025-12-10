import './index.css'

const PasswordItem = props => {
  const {eachPass, isVisible, onDeleteItem} = props
  const {id, website, name, pass} = eachPass
  const profileWord = name[0].toLocaleUpperCase()
  const colorList = [
    '#14b8a6',
    '#f97316',
    '#b91c1c',
    '#0ea5e9',
    '#f59e0b',
    '#10b981',
  ]
  const rand = Math.floor(Math.random() * 6)
  const profileBg = colorList[rand]
  const onDelete = () => {
    onDeleteItem(id)
  }

  return (
    <li className="item-container">
      <div style={{background: `${profileBg}`}} className="profile">
        {profileWord}
      </div>
      <div>
        <p className="web-text">{website}</p>
        <p className="name-text">{name}</p>
        {!isVisible && (
          <img
            className="stars-img"
            src="https://assets.ccbp.in/frontend/react-js/password-manager-stars-img.png "
            alt="stars"
          />
        )}
        {isVisible && <p className="pass-text">{pass}</p>}
      </div>
      <button data-testid="delete" onClick={onDelete}>
        <img
          className="delete-icon"
          src="https://assets.ccbp.in/frontend/react-js/password-manager-delete-img.png"
          alt="delete"
        />
      </button>
    </li>
  )
}

export default PasswordItem
