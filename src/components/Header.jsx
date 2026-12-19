import hatChef from '../assets/images/hat-chef.png';


export default function Header() {
    return (
        <header className="header">
            <img src={hatChef} alt="Chef Hat" className="hat-chef" />
            <h1>Make Me Chef</h1>
        </header>
    )
}