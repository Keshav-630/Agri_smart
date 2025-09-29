const FeaturesSection = () => {
    const features = [
        { icon: "camera", title: "Pest Detection", desc: "Scan your crops to identify pests and get immediate treatment recommendations." },
        { icon: "shopping-cart", title: "Marketplace", desc: "Sell your produce at global market rates or form agreements with buyers." },
        { icon: "video", title: "Expert Guidance", desc: "Learn new techniques with video tutorials and connect with farming experts." }
    ]

    return (
        <div className="mb-12">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Our Features</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {features.map((feature, index) => (
                    <div key={index} className="bg-white p-6 rounded-xl shadow feature-card transition duration-300 cursor-pointer">
                        <i className={`fas fa-${feature.icon} text-4xl text-primary mb-4`}></i>
                        <h3 className="font-bold text-lg mb-2">{feature.title}</h3>
                        <p className="text-gray-600">{feature.desc}</p>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default FeaturesSection