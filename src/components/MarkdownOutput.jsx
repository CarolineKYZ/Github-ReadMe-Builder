import { useState } from 'react';

function MarkdownOutput ({name, title, description}){
    const [copied, setCopied] = useState(false);
    const markdown = `# Hellow, I'm ${name}!

    ## ${title}
    
    ${description}`;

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