export default function Resume({
    className = "",
    children = "View resume",
}) {
    return (
        <a
            href="resume.pdf"
            target="_blank"
            rel="noreferrer"
            className={`pill ${className}`}
        >
            {children}
            <svg
                width="14"
                height="14"
                viewBox="0 0 14 14"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                aria-hidden="true"
            >
                <path d="M7 1v8M3.5 6 7 9.5 10.5 6M2 13h10" />
            </svg>
        </a>
    );
}
