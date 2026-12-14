import { Link, NavLink } from 'react-router-dom'
import { useCart } from '../hooks/useCart.js'
import { useAuth } from '../hooks/useAuth.js'

export default function Header() {
  const { totalCount } = useCart()
  const { user, profile, role, logout } = useAuth()

  const displayName = profile?.name || user?.displayName || user?.email

  return (
    <header className="header">
      <h1>
        <Link to="/">CampusEats</Link>
      </h1>
      <nav>
        <NavLink to="/" end>
          Vendors
        </NavLink>
        {role === 'vendor' && <NavLink to="/dashboard">Dashboard</NavLink>}
        {role === 'admin' && <NavLink to="/admin">Admin</NavLink>}
        {role === 'student' && (
          <NavLink to="/become-vendor">Sell food</NavLink>
        )}
        <NavLink to="/orders">My Orders</NavLink>
        <NavLink to="/cart">
          Cart <span className="badge">{totalCount}</span>
        </NavLink>
        {user ? (
          <>
            <span className="user-name">
              Hi, {displayName} {role && `(${role})`}
            </span>
            <button type="button" className="link" onClick={logout}>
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