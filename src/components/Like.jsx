import { useEffect, useState } from 'react'
import useMediaQuery from "./Change.jsx"
import { Navigation, A11y } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/navigation';


function Like({ favorites, toggleFavorite, addToCart }) {

    const [products, setProducts] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

    const isBelow768 = useMediaQuery('(max-width: 768px)');

    useEffect(() => {
        fetch(`${import.meta.env.BASE_URL}products.json`)
            .then(res =>  res.json())
            .then(data => { console.log(data); setProducts(data); setLoading(false); })
            .catch(err => { setError(err.message); setLoading(false); })
    }, [])

    if (loading) {
        return (
            <section className="like">
                <p>Loading</p>
            </section>
        )
    }

    if (error) {
        return (
            <section className="like">
                <p>Error : {error}</p>
            </section>
        )
    }


    return (
        <section className="like">
            <div className="like__container">
                <h2 className="like__title">Products You May Like</h2>
                {!isBelow768 && (<div className="like__block">
                    {products.map((item) => (
                        <div key={item.id} className="deals__card card" >
                            <div className="card__block">
                                <div className="card__block-img">
                                    <span className="card__block-discount">50%</span>
                                    <button onClick={() => toggleFavorite(item.id)} type="button" aria-label="Add to favorites" className={`card__like ${favorites.includes(item.id) ? 'card__like--active' : ''}`}><svg aria-hidden="true" className="card__like-icon" width="16" height="15" viewBox="0 0 16 15" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M7.99492 2.09771C6.49541 0.350194 3.99487 -0.119883 2.11608 1.48032C0.237294 3.08052 -0.0272131 5.75597 1.44821 7.64854C2.67492 9.22207 6.38739 12.5408 7.60414 13.6149C7.74026 13.7351 7.80833 13.7952 7.88772 13.8188C7.95701 13.8394 8.03284 13.8394 8.10213 13.8188C8.18152 13.7952 8.24959 13.7351 8.38571 13.6149C9.60246 12.5408 13.3149 9.22207 14.5416 7.64854C16.0171 5.75597 15.7848 3.06369 13.8738 1.48032C11.9627 -0.10305 9.49444 0.350194 7.99492 2.09771Z" strokeLinecap="round" strokeLinejoin="round" stroke="#737373" />
                                    </svg>
                                    </button>
                                    <img src={item.image} alt={item.name} className="card__img" />
                                </div>
                                <span className="card__name">{item.name}</span>
                                <div className="card__buy">
                                    <p className="card__price-current">{item.priceCurrent}<span>$</span><span className="card__price-was">{item.priceWas}</span></p>
                                    <button type="button" className="card__buy-cart" onClick={()=> addToCart(item)}><img src="ui-icons/cart-white.svg" alt="" /></button>
                                </div>
                            </div>
                        </div >
                    ))}
                </div>)}

                {isBelow768 && (
                    <Swiper className="like__slider"
                        modules={[Navigation, A11y]}
                        navigation={{ prevEl: '.deals-prev', nextEl: '.deals-next' }}
                        spaceBetween={18}
                        breakpoints={{
                            320: {
                                slidesPerView: 1,
                                spaceBetween: 10,
                            },
                            479: {
                                slidesPerView: 2,
                                spaceBetween: 10,
                            },
                        }}
                        onSlideChange={() => console.log('slide change')}
                        onSwiper={(swiper) => console.log(swiper)}
                    >
                        {products.map((item) => (
                            <SwiperSlide className="like__slider-item" key={item.id}>
                                <div className="like__block">
                                    <div className="deals__card card" >
                                        <div className="card__block">
                                            <div className="card__block-img">
                                                <span className="card__block-discount">50%</span>
                                                <button onClick={() => toggleFavorite(item.id)} type="button" aria-label="Add to favorites" className={`card__like ${favorites.includes(item.id) ? 'card__like--active' : ''}`}><svg aria-hidden="true" className="card__like-icon" width="16" height="15" viewBox="0 0 16 15" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                    <path d="M7.99492 2.09771C6.49541 0.350194 3.99487 -0.119883 2.11608 1.48032C0.237294 3.08052 -0.0272131 5.75597 1.44821 7.64854C2.67492 9.22207 6.38739 12.5408 7.60414 13.6149C7.74026 13.7351 7.80833 13.7952 7.88772 13.8188C7.95701 13.8394 8.03284 13.8394 8.10213 13.8188C8.18152 13.7952 8.24959 13.7351 8.38571 13.6149C9.60246 12.5408 13.3149 9.22207 14.5416 7.64854C16.0171 5.75597 15.7848 3.06369 13.8738 1.48032C11.9627 -0.10305 9.49444 0.350194 7.99492 2.09771Z" strokeLinecap="round" strokeLinejoin="round" stroke="#737373" />
                                                </svg>
                                                </button>
                                                <img src={item.image} alt={item.name} className="card__img" />
                                            </div>
                                            <span className="card__name">{item.name}</span>
                                            <div className="card__buy">
                                                <p className="card__price-current">{item.priceCurrent}<span className="card__price-was">{item.priceWas}</span></p>
                                                <button type="button" className="card__buy-cart" onClick={() => addToCart(item)}><img src="ui-icons/cart-white.svg" alt="" /></button>
                                            </div>
                                        </div>
                                    </div >
                                </div>
                            </SwiperSlide>
                        ))}


                    </Swiper>
                )}

                <div className="like__btn">
                    <button type="button" className="deals-next"><img src="ui-icons/slider-arrow.svg" alt="" /></button>
                    <button type="button" className="deals-prev"><img src="ui-icons/slider-arrow.svg" alt="" /></button>
                </div>
            </div>
        </section>
    )
}
export default Like