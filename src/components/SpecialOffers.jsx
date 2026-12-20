

const topOffers = [
    {
        id: "1",
        img: '/products/products-big/microwave.png',
        description: 'Quick and Hot',
        discount: '30% OFF'
    },
    {
        id: "2",
        img: '/products/products-big/kitchenware.png',
        description: 'Kitchenware from Top Brands',
        discount: '30% OFF'
    },
    {
        id: "3",
        img: '/products/products-big/travel.png',
        description: 'Travel with Quality',
        discount: '25% OFF'
    },

];

const bottomOffers = [
    {
        id: "4",
        img: '/products/products-big/fridge.png',
        description: 'Cool and High-Quality Refrigerators and Freezers',
        discount: '30% OFF'
    },
    {
        id: "5",
        img: '/products/products-big/washing-machine.png',
        description: 'Clean and Gleaming Clothes',
        discount: '30% OFF'
    },
]


function SpecialOffers() {
    return (
        <section className="offers">
            <div className="offers__container">
                {topOffers.map((item) => (
                    <a href="#" key={item.id} className="offers__item">
                        <div className="offers__card">
                            <img loading="lazy" src={item.img} alt={item.description} className="offers__card-img" />
                            <p className="offers__description"><span className="offers__card-discount">{item.discount}</span> {item.description}</p>
                        </div>
                    </a>
                ))}
                {bottomOffers.map((item) => (
                    <a href="#" key={item.id} className="offers__item offers__item--big">
                        <div className="offers__card offers__card--big">
                            <img loading="lazy" src={item.img} alt={item.description} className="offers__card-img" />
                            <p className="offers__description offers__description--big"><span className="offers__card-discount">{item.discount}</span> {item.description}</p>
                        </div>
                    </a>
                ))}
            </div>
        </section>
    );
}
export default SpecialOffers;

