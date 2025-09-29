const RegionSelection = ({ selectedRegion, setSelectedRegion }) => {
    const regions = [
        { id: 1, name: "Mountain Region", icon: "mountain", desc: "Cool climate, sloping terrain" },
        { id: 2, name: "Coastal Region", icon: "tint", desc: "Humid climate, sandy soil" },
        { id: 3, name: "Plains Region", icon: "sun", desc: "Moderate climate, fertile soil" },
        { id: 4, name: "Arid Region", icon: "fire", desc: "Dry climate, low rainfall" }
    ]

    return (
        <div className="mb-12">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Select Your Region</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {regions.map(region => (
                    <div
                        key={region.id}
                        className={`bg-white p-4 rounded-lg shadow cursor-pointer border-2 transition ${selectedRegion === region.id ? 'border-primary bg-neutral' : 'border-transparent'}`}
                        onClick={() => setSelectedRegion(region.id)}
                    >
                        <i className={`fas fa-${region.icon} text-3xl text-primary mb-2`}></i>
                        <h3 className="font-semibold">{region.name}</h3>
                        <p className="text-sm text-gray-600">{region.desc}</p>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default RegionSelection