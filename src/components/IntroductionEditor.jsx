
function IntroductionEditor ({name, setName, title, setTitle}) { 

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
        </div>
    );
}

export default IntroductionEditor;