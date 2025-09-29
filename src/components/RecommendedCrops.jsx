const RecommendedCrops = ({ selectedRegion }) => {
    const crops = [
        { id: 1, name: "Tomatoes", match: 85, image: "https://images.unsplash.com/photo-1590172205848-3db961eb0cdb?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80", desc: "Ideal for your soil with 6.5 pH level. Requires moderate rainfall." },
        { id: 2, name: "Wheat", match: 92, image: "https://images.unsplash.com/photo-1596638787647-904d822d751e?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1246&q=80", desc: "Perfect for your climate conditions. High market demand." },
        { id: 3, name: "Corn", match: 78, image: "https://images.unsplash.com/photo-1518635017498-87a84a2f9cbc?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1171&q=80", desc: "Suitable with proper irrigation. Good profit margin." }
    ]

    return (
        <div className="mb-12">
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-gray-800">Recommended Crops</h2>
                <button className="text-primary flex items-center">
                    View all <i className="fas fa-chevron-right ml-1 text-xs"></i>
                </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {crops.map(crop => (
                    <div key={crop.id} className="bg-white rounded-xl shadow-md overflow-hidden crop-card transition duration-300">
                        <div className="h-48 bg-cover bg-center" style={{ backgroundImage: `url(${crop.image})` }}></div>
                        <div className="p-6">
                            <div className="flex justify-between items-center mb-2">
                                <h3 className="font-bold text-lg">{crop.name}</h3>
                                <span className="bg-green-100 text-green-800 text-xs font-semibold px-2.5 py-0.5 rounded">
                                    {crop.match}% Match
                                </span>
                            </div>
                            <p className="text-gray-600 mb-4">{crop.desc}</p>
                            <div className="flex items-center mb-4">
                                <div className="w-full bg-gray-200 rounded-full h-2.5">
                                    <div className="bg-primary h-2.5 rounded-full progress-bar" style={{ width: `${crop.match}%` }}></div>
                                </div>
                            </div>
                            <div className="flex justify-between">
                                <button className="text-primary text-sm font-semibold">
                                    <i className="fas fa-seedling mr-1"></i> Planting Guide
                                </button>
                                <button className="text-secondary text-sm font-semibold">
                                    <i className="fas fa-shopping-cart mr-1"></i> Buy Seeds
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default RecommendedCrops