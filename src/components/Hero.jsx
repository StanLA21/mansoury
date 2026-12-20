import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';

const sliderData = [
    {
        id: '1',
        img: '/hero-slide/slide.png',
        title: 'Enhance Your Home with convenience and Style',
    },
    {
        id: '2',
        img: '/hero-slide/slide.png',
        title: 'Enhance Your Home with convenience and Style',
    },
    {
        id: '3',
        img: '/hero-slide/slide.png',
        title: 'Enhance Your Home with convenience and Style',
    },
]

function SliderItem({ img, title }) {
    return (
        <div className="slider__item-card">
            <div className="slider__item-bg">
                <img src={img} alt={title} />
            </div>
            <h1 className="hero__title">{title}</h1>
        </div>
    )
}



function Hero() {
    return (
        <section className="hero">
            <div className="hero__block">
                <Swiper
                    modules={[Pagination]}
                    pagination={{ clickable: true }}
                    spaceBetween={50}
                    slidesPerView={1}
                    onSlideChange={() => console.log('slide change')}
                    onSwiper={(swiper) => console.log(swiper)}
                    className="hero__slider slider"
                >
                    {sliderData.map((item) => (
                        <SwiperSlide key={item.id} className="slider__item">
                            <SliderItem
                                img={item.img}
                                title={item.title}
                            />
                        </SwiperSlide>
                    ))}

                </Swiper>
            </div>
        </section>
    )
}
export default Hero