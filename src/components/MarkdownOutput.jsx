import { useState } from 'react';

function MarkdownOutput ({name, title, description, bannerChoice, customBannerURL, banners}){
    const [copied, setCopied] = useState(false);
    let bannerURL = "";

    /// TODO: create utility function for PreviewPanel + MarkdownOutput
    /// to share this logic for banners
    if (bannerChoice === "custom"){
        bannerURL = customBannerURL
    } else {
        const selectedBanner = banners.find(
            (banner) => banner.id === bannerChoice
        );

        bannerURL = selectedBanner?.url || "";
    } 

    const markdown = `
    <div align="center">
    <h1> Hellow, I'm ${name}! </h1>

    <p><strong>${title}</strong></p>
    
    <p>${description}</p>
    
    <img src="${bannerURL}" alt="profile banner" width="695"> 

    </div>`;

    async function handleCopy() {
        await navigator.clipboard.writeText(markdown);
        setCopied(true);
        setTimeout(() => setCopied(false), 1500);
    }

    return (
        <div>

        <h2>Generated Markdown</h2>

        <pre>{markdown}</pre>

        <button onClick={handleCopy}>
            {copied ? "Copied!" : "Copy Markdown"}
        </button>

        </div>
    );
}

export default MarkdownOutput;