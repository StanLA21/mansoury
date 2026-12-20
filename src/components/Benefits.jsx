const benefitsData = [
    {
        id:'1',
        icon:'/ui-icons/support.svg',
        description:'Dedicated Support Team',
        name:'Online Support'
    },
    {
        id:'2',
        icon:'/ui-icons/shipping.svg',
        description:'Purchases Over $100',
        name:'Free Shipping'
    },
    {
        id:'3',
        icon:'/ui-icons/shopping.svg',
        description:'24/7 Purchasing',
        name:'Timeless Shopping'
    },
    {
        id:'4',
        icon:'/ui-icons/returns.svg',
        description:'No-Questions-Asked Returns',
        name:'Product Returns'
    },
]



function Benefits() {
    return (
        <section className="benefits">
            <div className="benefits__container">
                {benefitsData.map((item) => (
                    <div key={item.id} className="benefits__item">
                        <img src={item.icon} alt={item.name} className="benefits__item-img" />
                        <div className="benefits__item-description">
                            <span className="benefits__name">{item.name}</span>
                            <div className="benefits__description">{item.description}</div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    )
}
export default Benefits