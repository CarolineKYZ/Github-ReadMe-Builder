
function PreviewPanel ({name, title, description, bannerChoice, customBannerURL, banners}) { 

    const displayName = name || "Name";
    const displayTitle = title || "Work Title";
    const displayDesc = description || "This is my profile description";

    /// TODO: create utility function for PreviewPanel + MarkdownOutput
    /// to share this logic for banners
    let bannerURL = "";

    if (bannerChoice === "custom"){
        bannerURL = customBannerURL
    } else {
        const selectedBanner = banners.find(
            (banner) => banner.id === bannerChoice
        );

        bannerURL = selectedBanner?.url || "";

    } 

    return (
    <div className="preview-container">
        <div className="preview-file-header">
            <span>User / README.md</span>
        </div>

        <div className="preview-contents">
            <h2>Hello, I'm {displayName}!</h2>
            <h3>{displayTitle}</h3>
            <p>{displayDesc}</p>
            {bannerURL ? (
                <img 
                    className="preview-banner"
                    src={bannerURL} 
                    alt="profile banner" 
                />
            ) : (
                <p>No banner selected.</p>
            )}
        </div>


    </div>
    );
}

export default PreviewPanel;