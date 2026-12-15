
function PreviewPanel ({name, title}) { 

    const displayName = name || "Name";
    const displayTitle = title || "Work Title";

    return (
    <div>
        <h2>Live Preview</h2>
        <h3>Hello, I'm {displayName}!</h3>
        <p>{displayTitle}</p>
    </div>
    );
}

export default PreviewPanel;