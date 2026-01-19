import type React from 'react';

export interface IScarabRegexProps {
    regex: string;
}

export const ScarabRegex: React.FC<IScarabRegexProps> = ({ regex }) => {
    const handleCopyClicked = () => {
        navigator.clipboard.writeText(regex);
    };
    return (<>
        <div className="regex-container">
            <div className="regex-label">Regex: </div>
            <div className="regex">{regex}</div>
            <div className="regex-copy" onClick={handleCopyClicked}>Copy</div>
        </div>
    </>
    )
}