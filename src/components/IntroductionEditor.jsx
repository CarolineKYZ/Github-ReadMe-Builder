
function IntroductionEditor ({name, setName, title, setTitle, description, setDescription, 
    bannerChoice, setBannerChoice, customBannerURL, setCustomBannerURL}) { 


    return (
        <div>

            <div className="form-group">
                <label htmlFor="name">Name: </label>
                <input
                    id="name"
                    type="text"
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                />
            </div>
            
            <div className="form-group">
                <label htmlFor="title">Dev Title: </label>
                <input
                    id="title"
                    type="text"
                    value={title}
                    onChange={(event) => setTitle(event.target.value)}
                />
            </div>

            <div className="form-group">
                <label htmlFor="description">Description</label>
                <textarea 
                    id="description"
                    rows={2}
                    value={description}
                    onChange={(event) => setDescription(event.target.value)}
                />
            </div>

            <div className="form-group">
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
            </div>

            <div className="form-group">
                <label htmlFor="customBannerURL">Enter Custom URL:</label>
                <input 
                    id="customBannerURL"
                    type="text"
                    value={customBannerURL}
                    onChange={(event) => setCustomBannerURL(event.target.value)}
                />
            </div>

        </div>
    );
}

export default IntroductionEditor;