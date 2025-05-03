import { Link } from 'react-router-dom'
import logo from "../images[1]/images/logo/logo.png"
import { pageLinks } from '../data'


function Header() {
  return (
    <header>
      <div>
        <Link href="">
          <img src={logo} alt="Narosundar" />
        </Link>

        <ul>
          {
            pageLinks.map((link)=> {
              const {id, name, path} = link;
              return(
                <li key={id}>
                <Link to={path}>{name}</Link>
              </li>
              )
            }
            )
          };
        </ul>
      </div>
    </header>
  )
}
export default Header