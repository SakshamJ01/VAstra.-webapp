import { Menu, Search, ShoppingBag, UserRound, X } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { brand } from '../data/site';

const links = ['Men', 'Women', 'Kids', 'Home', 'Collections', 'About'];
export function Navbar() {
  const [open, setOpen] = useState(false);
  return <header className="navbar"><div className="container nav-inner"><button className="icon-button mobile-only" aria-label={open ? 'Close navigation' : 'Open navigation'} aria-expanded={open} onClick={() => setOpen((value) => !value)}>{open ? <X size={20}/> : <Menu size={20}/>}</button><Link className="wordmark" to="/" onClick={() => setOpen(false)}>{brand.name}</Link><nav aria-label="Main navigation">{links.map((item) => <Link to={`/${item.toLowerCase()}`} key={item}>{item}</Link>)}</nav><div className="nav-actions"><Link className="store-link" to="/stores">Find a Store</Link><button className="icon-button" aria-label="Search"><Search size={19}/></button><button className="icon-button desktop-only" aria-label="Account"><UserRound size={19}/></button><button className="icon-button" aria-label="Cart"><ShoppingBag size={19}/></button></div></div>{open ? <div className="mobile-menu" role="dialog" aria-label="Mobile navigation">{[...links, 'Stores', 'Contact'].map((item) => <Link to={`/${item.toLowerCase()}`} key={item} onClick={() => setOpen(false)}>{item}</Link>)}</div> : null}</header>;
}
