import { NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth.js'
import { useCart } from '../hooks/useCart.js'
import { clearRecentVendors } from '../services/recent.js'

export default function Header() {
  const { user, logout } = useAuth()
  const { cartCount } = useCart()
  const navigate = useNavigate()

  async function handleLogout() {
    if (user) {
      await clearRecentVendors(user.uid).catch(() => {})
      localStorage.removeItem(`ce-recent-${user.uid}`)
    }
    await logout()
    navigate('/')
  }

  return (
    <header className="header">
      <h1>CampusEats</h1>
      <nav>
        <NavLink to="/">Vendors</NavLink>
        <NavLink to="/orders">My Orders</NavLink>
        <NavLink to="/cart">
          Cart <span className="badge">{cartCount}</span>
        </NavLink>

        {user ? (
          <>
            <span className="user-name">Hi, {user.displayName || user.email}</span>
            <button type="button" className="link" onClick={handleLogout}>
              Log out
            </button>
          </>
        ) : (
          <NavLink to="/login">Log in</NavLink>
        )}
      </nav>
    </header>
  )
}