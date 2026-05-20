import './Header.css'
import { FiSearch, FiBell } from 'react-icons/fi'

const Header = () => {
  return (
    <header className="header">
      <div className="header-left">
        <div className="search-box">
          <FiSearch className="search-icon" />
          <input type="text" placeholder="Search" />
        </div>
      </div>

      <div className="header-right">
        <button className="upgrade-btn">
          Upgrade Plan
        </button>

        <button className="campaign-btn">
          Create Campaign
        </button>

        <div className="icon-box">
          <FiBell />
        </div>

        <div className="profile-circle">
          V
        </div>
      </div>
    </header>
  )
}

export default Header