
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
    <div>
        <h2>Live Preview</h2>
        <h3>Hello, I'm {displayName}!</h3>
        <p>{displayTitle}</p>
        <p>{displayDesc}</p>
        {bannerURL ? (
            <img src={bannerURL} alt="profile banner" />
        ) : (
            <p>No banner selected.</p>
        )}
    </div>
    );
}

export default PreviewPanel;