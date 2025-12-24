import { Link } from "react-router-dom"

const Header = () => {
    return (
        <nav className="flex justify-between p-7">
            <img className="w-10" src="https://assets.ccbp.in/frontend/react-js/wave-logo-img.png" alt="" />
            <ul className="list-none flex gap-3 font-bold">
                {[{item: "Home", location: "/"},  {item: "About", location: "/about"}, {item: "Contact", location: "/contact"}].map(eachItem => <li key={eachItem.item}><Link to={eachItem.location}>{eachItem.item}</Link></li>)}
            </ul>
        </nav>
    )
}
export default Header