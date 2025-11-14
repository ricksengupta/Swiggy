const Shimmer = () => {
    return (
        <div className="shimmer-container">
            {/* Create an array of 10 shimmer cards */}
            {Array(10)
                .fill("")
                .map((element, index) => (
                    <div key={index} className="shimmer-card">
                        <div className="shimmer-img"></div>
                        <div className="shimmer-title"></div>
                        <div className="shimmer-tags"></div>
                        <div className="shimmer-details"></div>
                    </div>
                ))}
        </div>
    );
};

export default Shimmer;