const HeroSection = () => {
    return (
        <div className="bg-gradient-to-r from-primary to-secondary rounded-2xl p-8 text-white mb-12">
            <div className="max-w-3xl">
                <h1 className="text-4xl font-bold mb-4">Smart Plantation Management</h1>
                <p className="text-xl mb-6">
                    Get personalized crop recommendations based on your region's climate and soil conditions.
                    Manage pests effectively and connect with global markets.
                </p>
                <button className="bg-white text-primary font-bold py-3 px-6 rounded-lg shadow-lg hover:bg-gray-100 transition duration-300">
                    Get Started <i className="fas fa-arrow-right ml-2"></i>
                </button>
            </div>
        </div>
    )
}

export default HeroSection