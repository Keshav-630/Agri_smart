const Footer = () => {
    return (
        <footer className="pt-12 border-t border-gray-200">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
                <div>
                    <h3 className="text-lg font-semibold mb-4">AgriSmart</h3>
                    <p className="text-gray-600">Transforming agriculture through technology and innovation.</p>
                </div>
                <div>
                    <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
                    <ul className="space-y-2">
                        <li><a href="#" className="text-gray-600 hover:text-primary">Home</a></li>
                        <li><a href="#" className="text-gray-600 hover:text-primary">Services</a></li>
                        <li><a href="#" className="text-gray-600 hover:text-primary">Marketplace</a></li>
                        <li><a href="#" className="text-gray-600 hover:text-primary">Contact</a></li>
                    </ul>
                </div>
                <div>
                    <h3 className="text-lg font-semibold mb-4">Resources</h3>
                    <ul className="space-y-2">
                        <li><a href="#" className="text-gray-600 hover:text-primary">Blog</a></li>
                        <li><a href="#" className="text-gray-600 hover:text-primary">Guides</a></li>
                        <li><a href="#" className="text-gray-600 hover:text-primary">FAQ</a></li>
                        <li><a href="#" className="text-gray-600 hover:text-primary">Support</a></li>
                    </ul>
                </div>
                <div>
                    <h3 className="text-lg font-semibold mb-4">Subscribe</h3>
                    <p className="text-gray-600 mb-4">Get the latest updates and offers</p>
                    <div className="flex">
                        <input type="email" placeholder="Your email" className="px-4 py-2 rounded-l border border-gray-300 focus:outline-none focus:ring-1 focus:ring-primary w-full" />
                        <button className="bg-primary text-white px-4 py-2 rounded-r">Subscribe</button>
                    </div>
                </div>
            </div>
            <div className="py-6 border-t border-gray-200 text-center text-gray-600">
                <p>© 2023 AgriSmart. All rights reserved.</p>
            </div>
        </footer>
    )
}

export default Footer