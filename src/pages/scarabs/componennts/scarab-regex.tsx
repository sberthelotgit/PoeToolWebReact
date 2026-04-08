interface ScarabRegexProps {
    regex: string;
    onCopy: () => void;
}

export function ScarabRegex({ regex, onCopy }: ScarabRegexProps) {
    return (<><div className="regex-container">
        <div className="regex-label">Regex:</div>
        <div className="regex">{regex}</div>
        <div
            className="regex-copy"
            tabIndex={0}
            onClick={onCopy}
            onKeyUp={(e) => e.key === 'Enter' && onCopy()}
        >
            Copy
        </div>
    </div></>)
}