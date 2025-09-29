const SoilTestingCTA = () => {
    return (
        <div className="bg-primary rounded-2xl p-8 text-white mb-12">
            <div className="flex flex-col md:flex-row items-center justify-between">
                <div className="mb-6 md:mb-0 md:mr-6">
                    <h2 className="text-2xl font-bold mb-2">Get Your Soil Tested Today!</h2>
                    <p className="opacity-90">Professional soil testing at minimal cost with detailed analysis and recommendations.</p>
                </div>
                <button className="bg-white text-primary font-bold py-3 px-6 rounded-lg shadow-lg hover:bg-gray-100 transition duration-300 whitespace-nowrap">
                    Book Now <i className="fas fa-flask ml-2"></i>
                </button>
            </div>
        </div>
    )
}

export default SoilTestingCTA