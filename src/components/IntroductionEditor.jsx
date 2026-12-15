
function IntroductionEditor ({name, setName, title, setTitle, description, setDescription, 
    bannerChoice, setBannerChoice, customBannerURL, setCustomBannerURL}) { 


    return (
        <div>
            <div>
            <h2>Customize Your Introduction</h2>

            <label htmlFor="name">Name: </label>
            <input
                id="name"
                type="text"
                value={name}
                onChange={(event) => setName(event.target.value)}
            />

            <label htmlFor="title">Dev Title: </label>
            <input
                id="title"
                type="text"
                value={title}
                onChange={(event) => setTitle(event.target.value)}
            />
            </div>

            <label htmlFor="description">Description</label>
            <textarea 
                id="description"
                rows={3}
                value={description}
                onChange={(event) => setDescription(event.target.value)}
            />

            <label>Choose Banner Image:</label>
            <select
                value={bannerChoice}
                onChange={(event) => setBannerChoice(event.target.value)}
            >
                <option value="ocean">Ocean</option>
                <option value="mountains">Mountain</option>
                <option value="forrest">Forrest</option>
                <option value="customURL">Custom URL</option>
            </select>

            <label htmlFor="customBannerURL">Enter Custom URL:</label>
            <input 
                id="customBannerURL"
                type="text"
                value={customBannerURL}
                onChange={(event) => setCustomBannerURL(event.target.value)}
            />


        </div>
    );
}

export default IntroductionEditor;