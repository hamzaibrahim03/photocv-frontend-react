function getPageList(currentPage, totalPages) {
    if (totalPages <= 7) {
        return Array.from({ length: totalPages }, (_, i) => i + 1);
    }
    const pages = new Set([1, 2, totalPages - 1, totalPages, currentPage - 1, currentPage, currentPage + 1]);
    const sorted = Array.from(pages).filter((p) => p >= 1 && p <= totalPages).sort((a, b) => a - b);
    const result = [];
    let prev = 0;
    for (const page of sorted) {
        if (prev && page - prev > 1) {
            result.push("...");
        }
        result.push(page);
        prev = page;
    }
    return result;
}

function Pagination({ currentPage, totalPages, onPageChange, totalItems, pageSize }) {
    if (!totalPages || totalPages <= 1) return null;
    const pages = getPageList(currentPage, totalPages);
    const shownCount = totalItems
        ? Math.min(pageSize, totalItems - (currentPage - 1) * pageSize)
        : null;
    return (
        <div className="app-pagination">
            <nav className="app-pagination-nav" aria-label="pagination">
                <button type="button" className="app-pagination-nav-btn" disabled={currentPage === 1} onClick={() => onPageChange(currentPage - 1)}>
                    <span className="app-pagination-arrow">‹</span> Previous
                </button>
                <div className="app-pagination-pages">
                    {pages.map((page, index) =>
                        page === "..." ? (
                            <span key={`ellipsis-${index}`} className="app-pagination-ellipsis">…</span>
                        ) : (
                            <button type="button" key={page} className={`app-pagination-page ${page === currentPage ? "active" : ""}`} onClick={() => onPageChange(page)}>
                                {page}
                            </button>
                        )
                    )}
                </div>
                <button type="button" className="app-pagination-nav-btn" disabled={currentPage === totalPages} onClick={() => onPageChange(currentPage + 1)}>
                    Next <span className="app-pagination-arrow">›</span>
                </button>
            </nav>
            {totalItems ? (
                <span className="app-pagination-summary">
                    Showing {shownCount} of {totalItems} results
                </span>
            ) : null}
        </div>
    );
}

export default Pagination;
