import {Component} from 'react'
import './index.css'
import {v4} from 'uuid'
import PasswordItem from '../PasswordItem'

class PasswordCreate extends Component {
  state = {
    domainName: '',
    userName: '',
    password: '',
    itemList: [],
    search: '',
    isVisible: false,
  }

  togglePassVisibility = event => {
    this.setState({isVisible: event.target.checked})
  }

  onDeleteItem = id => {
    console.log('000')
    const {itemList} = this.state
    this.setState({
      itemList: itemList.filter(eachItem => {
        if (eachItem.id !== id) {
          return eachItem
        }
      }),
    })
  }

  onSearch = event => {
    this.setState({search: event.target.value})
  }

  onUpdateDomain = event => {
    this.setState({domainName: event.target.value})
  }

  onUpdateUser = event => {
    this.setState({userName: event.target.value})
  }

  onUpdatePassword = event => {
    this.setState({password: event.target.value})
  }

  onAddItem = event => {
    event.preventDefault()
    const {domainName, userName, password} = this.state
    if (domainName && password && userName) {
      const newItem = {
        id: v4(),
        website: domainName,
        name: userName,
        pass: password,
      }
      this.setState(prev => ({
        itemList: [...prev.itemList, newItem],
        domainName: '',
        userName: '',
        password: '',
      }))
    }
  }

  render() {
    const {itemList, isVisible, search, domainName, password, userName} =
      this.state
    const filteredItemsList = itemList.filter(eachItem => {
      if (
        eachItem.name.toLocaleLowerCase().includes(search.toLocaleLowerCase())
      ) {
        return eachItem
      }
    })
    const noOfPasswords = itemList.length
    return (
      <div className="bg-container">
        <div>
          <img
            className="app-logo"
            src="https://assets.ccbp.in/frontend/react-js/password-manager-logo-img.png"
            alt="app logo"
          />
        </div>

        <div>
          <div className="top-section">
            <form onSubmit={this.onAddItem} className="form-card">
              <h1 className="top-section-header">Add New Password</h1>
              <div className="input-field-one">
                <div className="input-img-container">
                  <img
                    className="input-img"
                    src="https://assets.ccbp.in/frontend/react-js/password-manager-website-img.png"
                    alt="website"
                  />
                </div>
                <input
                  onChange={this.onUpdateDomain}
                  placeholder="Enter Website"
                  className="input-feild"
                  type="text"
                  value={domainName}
                />
              </div>
              <div className="input-field-two">
                <div className="input-img-container">
                  <img
                    className="input-img"
                    src="https://assets.ccbp.in/frontend/react-js/password-manager-username-img.png"
                    alt="username"
                  />
                </div>
                <input
                  onChange={this.onUpdateUser}
                  placeholder="Enter Username"
                  className="input-feild"
                  type="text"
                  value={userName}
                />
              </div>
              <div className="input-field-three">
                <div className="input-img-container">
                  <img
                    className="input-img"
                    src="https://assets.ccbp.in/frontend/react-js/password-manager-password-img.png"
                    alt="password"
                  />
                </div>
                <input
                  onChange={this.onUpdatePassword}
                  placeholder="Enter Password"
                  className="input-feild"
                  type="password"
                  value={password}
                />
              </div>
              <button className="add-btn" type="submit">
                Add
              </button>
            </form>

            <img
              className="pm-img"
              src="https://assets.ccbp.in/frontend/react-js/password-manager-lg-img.png "
              alt="password manager"
            />
          </div>

          <div className="bottom-section">
            <div className="header-section">
              <div className="no-of-pass-card">
                <h1 className="no-of-items">Your Passwords</h1>
                <p>{noOfPasswords}</p>
              </div>
              <div className="input-field-four">
                <div className="input-img-container-one">
                  <img
                    className="input-img"
                    src="https://assets.ccbp.in/frontend/react-js/password-manager-search-img.png"
                    alt="search"
                  />
                </div>
                <input
                  onChange={this.onSearch}
                  placeholder="Search"
                  className="input-feild"
                  type="search"
                />
              </div>
            </div>
            <hr />
            <div className="show-pass-container">
              <input
                onClick={this.togglePassVisibility}
                className="toggle-pass"
                id="tooglePassword"
                type="checkbox"
              />
              <label className="toggle-pass-label" htmlFor="tooglePassword">
                Show Passwords
              </label>
            </div>
            <ul className="passwords-container">
              {noOfPasswords <= 0 && (
                <div className="no-items-display">
                  <img
                    className="no-pass"
                    src="https://assets.ccbp.in/frontend/react-js/no-passwords-img.png"
                    alt="no passwords"
                  />
                  <p className="no-pass-text">No Passwords</p>
                </div>
              )}
              {filteredItemsList.map(eachItem => (
                <PasswordItem
                  onDeleteItem={this.onDeleteItem}
                  isVisible={isVisible}
                  key={eachItem.id}
                  eachPass={eachItem}
                />
              ))}
            </ul>
          </div>
        </div>
      </div>
    )
  }
}

export default PasswordCreate
