
function Header(){
    return(
        <div className="heading">
            <img className="images" src="https://images.indianexpress.com/2021/01/myntra.png" height="100px" width="100px" />
            <div className="options">
                <button className="but">Men</button>
                <button className="but">Women</button>
                <button className="but">Kids</button>
                <button className="but">Home and Living</button>
                <button className="but">Beauty</button>
                <button className="but">Studio</button>
            </div>
            <input className="searchbar" placeholder="search for products, brands and more" ></input>
            <div className="profile">
                <button className="pro">profile</button>
                <button className="pro">wishlist</button>
                <button className="pro">bag</button>
            </div>
        </div>
    )
}

export default Header;