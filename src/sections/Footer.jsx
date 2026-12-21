const socialLinks = [
    { name: 'GitHub', href: 'https://github.com/ArunRawat404', icon: '/assets/github.svg' },
    { name: 'LinkedIn', href: 'https://www.linkedin.com/in/arunrawat404/', icon: '/assets/linkedin.svg' },
    { name: 'X (Twitter)', href: 'https://x.com/arunrawat404', icon: '/assets/twitter.svg' },
    { name: 'CodePen', href: 'https://codepen.io/arunrawat404', icon: '/assets/codepen.svg' },
    // Hidden until there are articles on Medium:
    // { name: 'Medium', href: 'https://medium.com/@arunrawat404', icon: '/assets/medium.svg' },
    { name: 'LeetCode', href: 'https://leetcode.com/u/ArunRawat404/', icon: '/assets/leetcode.svg' },
];

const Footer = () => {
    return (
        <footer className="flex flex-wrap items-center justify-between gap-5 pb-3 border-t c-space pt-7 border-black-300">
            <div className="flex gap-2 text-white-500">
                <p>Terms & Conditions</p>
                <p>|</p>
                <p>Privacy Policy</p>
            </div>

            <div className="flex gap-3">
                {socialLinks.map(({ name, href, icon }) => (
                    <a
                        key={name}
                        target="_blank"
                        rel="me noopener noreferrer"
                        href={href}
                        aria-label={`Arun Rawat on ${name}`}
                        className="hover:invert hover:animate-bounce social-icon"
                    >
                        <img src={icon} alt={name} className="w-1/2 h-1/2" />
                    </a>
                ))}
            </div>

            <p className="text-white-500">© {new Date().getFullYear()} Arun Rawat. All rights reserved. </p>
        </footer>
    )
}

export default Footer;
