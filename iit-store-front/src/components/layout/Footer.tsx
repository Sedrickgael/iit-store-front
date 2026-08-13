import { Link } from 'react-router-dom'

export function Footer() {
  return (
    <footer className="border-b px-4 py-3">
      <nav className="container mx-auto flex items-center justify-between">
        <Link to="/" className="text-xl font-bold">iit-store</Link>
        <div className="flex gap-4">
          <Link to="/products">Produits</Link>
          <Link to="/cart">Panier</Link>
          <Link to="/login">Connexion</Link>
        </div>
      </nav>
    </footer>
  )
}