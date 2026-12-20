const footerData = [
    {
        id: '1',
        title: 'Stay Connected',
        links: [
            {
                id: 'address',
                label: 'Address: Istanbul, Turkey',
                href: 'https://maps.app.goo.gl/AEvap28NzHos7Ydv7',
                target: '_blank',
            },
            {
                id: 'phone',
                label: 'Phone: (+90) 985 98 75',
                href: 'tel:+909859875'
            },
        ],
        social: {
            title: 'Follow us on social media',
            icons: [
                { id: 'twitter', icon: '/social-icons/twitter.svg', href: '#', label: 'Twitter' },
                { id: 'facebook', icon: '/social-icons/facebook.svg', href: '#', label: 'Facebook' },
                { id: 'linkedin', icon: '/social-icons/linkedin.svg', href: '#', label: 'LinkedIn' },
                { id: 'instagram', icon: '/social-icons/instagram.svg', href: '#', label: 'Instagram' },
            ],
        },
    },
    {
        id: '2',
        title: 'Mansoury.',
        links: [
            {
                id: 'about',
                label: 'About Us',
                href: '#'
            },
            {
                id: 'careers',
                label: 'Careers',
                href: '#'
            },
            {
                id: 'collaboration',
                label: 'Collaboration',
                href: '#'
            },
            {
                id: 'dashboard',
                label: 'Dashboard',
                href: '#'
            },
            {
                id: 'policies',
                label: 'Policies',
                href: '#'
            },
        ]
    },
    {
        id: '3',
        title: 'Customer Services',
        links: [
            {
                id: 'rules',
                label: 'Rules and Regulations',
                href: '#'
            },
            {
                id: 'terms',
                label: 'Terms of Use',
                href: '#'
            },
            {
                id: 'return',
                label: 'Return Procedures',
                href: '#'
            },
            {
                id: 'privacy',
                label: 'Privacy Policy',
                href: '#'
            },
            {
                id: 'forums',
                label: 'Forums',
                href: '#'
            },
        ]
    },
    {
        id: '4',
        title: 'Quick Access',
        links: [
            {
                id: 'contact',
                label: 'Contact Us',
                href: '#'
            },
            {
                id: 'blog',
                label: 'Blog',
                href: '#'
            },
            {
                id: 'refunds',
                label: 'Returns and refunds',
                href: '#'
            },
            {
                id: 'track',
                label: 'Track order',
                href: '#'
            },
            {
                id: 'faq',
                label: 'FAQ',
                href: '#'
            },
        ]
    },
]


function Footer() {
    return (
        <footer className="footer">
            <div className="footer__container">
                {footerData.map((colums) => (
                    <div key={colums.id} className="footer__col">
                        <h3 className="footer__title">{colums.title}</h3>
                        <ul className="footer__list">
                            {colums.links.map((links) => (
                                <li key={links.id} className="footer__item">
                                    <a href={links.href} className="footer__link" target={links.target}
                                        rel={links.target === '_blank' ? 'noopener noreferrer' : undefined}>{links.label}</a>
                                </li>
                            ))}
                        </ul>
                        {colums.social && (
                            <div className="footer__social">
                                <p className="footer__social-title">{colums.social.title}</p>
                                <div className="footer__social-list">
                                    {colums.social.icons.map((soc) => (
                                        <a key={soc.id} href={soc.href} className="footer__social-link" aria-label={soc.label}>
                                            <img src={soc.icon} alt={soc.label} />
                                        </a>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                ))}
            </div>
            <div className="footer__creator"><a href="#" className="footer__creator-link">Coded by Stanislav Aloshyn</a></div>
        </footer>
    )
}
export default Footer