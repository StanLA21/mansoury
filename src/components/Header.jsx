import { useState, useEffect, } from 'react'
import useMediaQuery from "./Change.jsx"
import { InputMask } from "@react-input/mask"


/*_________________________________________PROMO_________________________*/

const promoSocialData = [
    {
        name: 'facebook',
        icon: 'social-icons/facebook.svg',
    },
    {
        name: 'instagram',
        icon: 'social-icons/instagram.svg',
    },
    {
        name: 'twitter',
        icon: 'social-icons/twitter.svg',
    },
]

function PromoSocial() {
    return (
        <div className="promo__social">
            <span className="promo__social-text">Follow us: </span>
            {promoSocialData.map((item) => (
                <a href="#" className="promo__social-link" target="_blank" rel="noreferrer" key={item.name}>
                    <img src={item.icon} alt={item.name} className="promo__social-icon" />
                </a>
            ))}
        </div>
    )
}

/*_________________________________________PROMO-END_________________________*/

/*_________________________________________navMenu_________________________*/

const navMenuData = [
    {
        name: 'Home',
        href: '#',
    },
    {
        name: 'Products',
        href: '#',
    },
    {
        name: 'Pages',
        href: '#',
    },
    {
        name: 'About us',
        href: '#',
    },
    {
        name: 'Contact us',
        href: '#',
    },
]
/*_________________________________________navMenu-END_________________________*/
function NavMenu({link}) {
    return (
        navMenuData.map((item) => (
            <li className="menu__item" key={item.name}>
                <a href={item.href} className="menu__link" onClick={link} >{item.name}</a>
            </li>
        ))
    )
}
/*_________________________________________navMenu-END_________________________*/


function Header({ cart, setCart, addToCart, toggleCart, isCartOpen, increaseQuantity, decreaseQuantity, deleteItem, clearCart }) {


    const handlePaymentSubmit = (e) => {
        e.preventDefault()
        setIsLoading(true)
        setTimeout(() => {
            setIsLoading(false)
            setIsSuccess(true)
            clearCart()
            setCardNumber('')
            setCardCvv('')
            setCardDate('')
        }, 1500);
    }

    const [cardNumber, setCardNumber] = useState('');
    const [cardCvv, setCardCvv] = useState('');
    const [cardDate, setCardDate] = useState('');

    const [errorMessage, setErrorMessage] = useState({ cardNumber: false, cardCvv: false, cardDate: false })

    function isCardDateValid(cardDate) {
        const dateValid = (cardDate.replace(/\D/g, ''))
        if (dateValid.length !== 4) {
            return false
        }

        const month = parseInt(dateValid.slice(0, 2), 10)
        const year = parseInt(dateValid.slice(2, 4), 10)
        if (month < 1 || month > 12) {
            return false
        }

        const now = new Date()
        const currentYear = now.getFullYear() % 100;
        const currentMonth = now.getMonth() + 1;

        if (year < currentYear) return false
        if (year === currentYear && month < currentMonth) return false
        return true
    }


    const isFormValid = (cardNumber.replace(/\D/g, '').length === 16 && cardDate.replace(/\D/g, '').length === 4 && cardCvv.replace(/\D/g, '').length === 3)



    const cartTotal = cart.reduce((sum, item) => sum + item.priceCurrent * item.quantity, 0)

    const [isLoading, setIsLoading] = useState(false)
    const [isSuccess, setIsSuccess] = useState(false)

    const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
    const toggleCheckOut = () => {
        setIsCheckoutOpen(!isCheckoutOpen);
    }

    const togglePaymentClose = () => {
        setIsSuccess(false);
        setIsCheckoutOpen(false)
    }

    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    }

    const toggleLinkClick = () => {
        setIsMenuOpen(false);
    }


    const isBelow950 = useMediaQuery('(max-width: 950px)');
    const isBelow768 = useMediaQuery('(max-width: 768px)');

    useEffect(() => {
        if (isMenuOpen || isCheckoutOpen) {
            document.body.classList.add('lock');
        } else {
            document.body.classList.remove('lock');
        }
        return () => {
            document.body.classList.remove('lock');
        };
    }, [isMenuOpen, isCheckoutOpen]);



    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 40) {
                setIsScrolled(true);
            } else {
                setIsScrolled(false);
            }
        };
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => {
            window.removeEventListener('scroll', handleScroll);
        };
    }, []);




    return (
        <header className={`header ${isScrolled ? 'header--blurred' : ''}`}>
            <div className={`header__promo promo ${isMenuOpen ? 'hide' : ''}`}>
                <div className="promo__container">
                    {!isBelow950 && <PromoSocial />}
                    <span className="promo__discount">Winter is coming! 50% off for new year</span>
                    {!isBelow768 && (<div className="promo__info">
                        <a href="tel:(+98) 253-1189" className="promo__info-link"><img src="ui-icons/phone.svg" alt="" />(+98) 253-1189</a>
                        <a href="mailto:pigmentagency@gmail.com" target="_blank" className="promo__info-link"><img src="ui-icons/email.svg" alt="" /> pigmentagency@gmail.com</a>
                    </div>)}
                </div>
            </div>
            <div className="header__main main">
                <div className="main__container">
                    <div className="main__block">
                        <button type='button' className={`main__burger ${isMenuOpen ? 'active' : ''}`} onClick={toggleMenu}>
                            <span></span>
                            <span></span>
                            <span></span>
                        </button>
                        <a href="#" className="main__logo" onClick={toggleLinkClick}>Mansoury.</a>
                    </div>
                    <nav className={`main__menu menu ${isMenuOpen ? 'active' : ''}`}>
                        <ul className="menu__list">
                            <NavMenu link={toggleLinkClick} />
                        </ul>
                        {isBelow950 && <PromoSocial />}
                        {isBelow768 && (<div className="promo__info">
                            <a href="tel:(+98) 253-1189" className="promo__info-link"><img src="ui-icons/phone.svg" alt="" />(+98) 253-1189</a>
                            <a href="mailto:pigmentagency@gmail.com" type="email" target="_blank" className="promo__info-link"><img src="ui-icons/email.svg" alt="" /> pigmentagency@gmail.com</a>
                        </div>)}
                    </nav>
                    <div className={`main__actions ${isMenuOpen ? 'hide' : ''}`}>
                        <button type="button" disabled className="main__actions-btn main__actions-btn--reg">
                            <img src="ui-icons/login.svg" alt="" />Register / Login</button>
                        <button type="button" className={`main__actions-btn main__actions-cart main__actions-btn--square ${isCartOpen ? 'active' : ''}`} onClick={toggleCart}>
                            <span className="main__actions-counter">{cart.length}</span>
                            <img src="ui-icons/cart.svg" alt="" />
                        </button>
                        <button type="button" className="main__actions-btn main__actions-btn--square">
                            <img src="ui-icons/search.svg" alt="" />
                        </button>
                    </div>
                </div>
                <div className={`main__cart cart ${isCartOpen ? 'active' : ''}`}>
                    <div className="cart__block">
                        <button type="button" className={`cart__close ${isCartOpen ? 'close' : ''}`} onClick={toggleCart}>
                            <span></span>
                            <span></span>
                        </button>
                        <div className="cart__item">
                            {cart.map((item) => (
                                <div key={item.id} className="deals__card card" >
                                    <div className="card__block">
                                        <div className="card__block-img">
                                            <span className="card__block-discount">50%</span>
                                            <img src={item.image} alt={item.name} className="card__img" />
                                        </div>
                                        <span className="card__name">{item.name}</span>
                                        <div className="card__buy">
                                            <p className="card__price-current">{item.priceCurrent}<span>$</span><span className="card__price-was">{item.priceWas}</span></p>
                                            <button type="button" className="card__buy-cart"><img src="ui-icons/cart-white.svg" alt="" /></button>
                                        </div>
                                    </div>
                                    <div className="cart__actions">
                                        <div className="cart__controls">
                                            <button
                                                className="cart__btn"
                                                type="button"
                                                onClick={() => decreaseQuantity(item.id)}
                                                disabled={item.quantity === 1}
                                            >-</button>
                                            <span className="cart__qty">{item.quantity}</span>
                                            <button
                                                className="cart__btn"
                                                type="button"
                                                onClick={() => increaseQuantity(item.id)}
                                            >+</button>
                                        </div>
                                        <span className="card__total">{item.quantity * item.priceCurrent}</span>
                                        <div className="cart__total total">
                                            <button type="button" className="total__btn total__reset" onClick={() => deleteItem(item)}>Delete</button>
                                        </div>
                                    </div>
                                </div >
                            ))}
                        </div>
                        <span className="cart__sum">Total: {cartTotal} $</span>
                        <button type="button" className={`cart__payment-btn ${isCheckoutOpen ? 'open' : ''}`} onClick={toggleCheckOut} disabled={cartTotal === 0} >Payment</button>
                    </div>
                </div>
                <div className={`payment__block ${isCheckoutOpen ? 'open' : ''}`}>
                    {isSuccess ? <div className="payment__success"><button type="button" className="payment__close" onClick={togglePaymentClose} >Close</button><p>Thanks, the payment has gone through—your money is now ours.</p></div> :
                        <form action="" className="payment__form" onSubmit={handlePaymentSubmit}>
                            <div className="payment__item payment__item--full">
                                <label htmlFor="card-number">Card Number</label>
                                <InputMask type="text" placeholder='____-____-____-____' mask='____-____-____-____' showMask replacement={{ "_": /\d/ }} inputMode="numeric" value={cardNumber} onChange={(e) => setCardNumber(e.target.value)} name="card-number" id="card-number" className="payment__input payment__input-number" />
                            </div>
                            <div className="payment__item">
                                <label htmlFor="card-date">MM/YY</label>
                                <InputMask type="text" placeholder='__/__' mask='__/__' showMask replacement={{ "_": /\d/ }} inputMode="numeric" value={cardDate} onChange={(e) => { setCardDate(e.target.value); setErrorMessage(prev => ({ ...prev, cardDate: e.target.value.replace(/\D/g, '').length < 4 ? false : !isCardDateValid(e.target.value) })) }} name="card-date" id="card-date" className={`payment__input payment__input-date ${errorMessage.cardDate ? "input--error" : ""}`} />
                            </div>
                            <div className="payment__item">
                                <label htmlFor="card-cvv">CVV</label>
                                <InputMask type="text" placeholder='___' mask='___' showMask replacement={{ "_": /\d/ }} inputMode="numeric" value={cardCvv} onChange={(e) => setCardCvv(e.target.value)} name="card-cvv" id="card-cvv" className="payment__input payment__input-cvv" />
                            </div>
                            <button type="submit" className="payment__confirm" disabled={isLoading || !isFormValid || !isCardDateValid(cardDate)}>{isLoading ? "Processing... " : "Confirm"}</button>
                            <button type="button" className="payment__close" onClick={togglePaymentClose} >Close</button>
                        </form>}
                </div>
            </div>
        </header>
    )
}
export default Header