
import React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

export default function Pagination({ pagination, onPageChange }) {
    const {
        currentPage,
        totalPages,
        totalItems,
        pageSize,
        hasPreviousPage,
        hasNextPage,
    } = pagination;

    if (totalPages <= 1) return null;

    const firstItem = (currentPage - 1) * pageSize + 1;
    const lastItem = Math.min(currentPage * pageSize, totalItems);

    return (
        <nav className="blog-pagination" aria-label="Paginação dos artigos">
            <p className="pagination-summary" aria-live="polite">
                Exibindo {firstItem}–{lastItem} de {totalItems} artigos
            </p>

            <div className="pagination-controls">
                <button
                    type="button"
                    className="pagination-button"
                    disabled={!hasPreviousPage}
                    onClick={() => onPageChange(currentPage - 1)}
                >
                    <ChevronLeft size={18} aria-hidden="true" />
                    Anterior
                </button>

                <span className="pagination-current" aria-live="polite">
                    Página {currentPage} de {totalPages}
                </span>

                <button
                    type="button"
                    className="pagination-button"
                    disabled={!hasNextPage}
                    onClick={() => onPageChange(currentPage + 1)}
                >
                    Próxima
                    <ChevronRight size={18} aria-hidden="true" />
                </button>
            </div>
        </nav>
    );
}
