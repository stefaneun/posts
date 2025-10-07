
import React from 'react';

import {
    PaginationContainer,
    PageButton,
    PageInfo,
    Ellipsis,
    NavigationButton
} from './styles';

export const Pagination = ({
    currentPage,
    totalPages,
    onPageChange,
    totalCount,
    limit
}) => {
    const getVisiblePages = () => {
        if (totalPages <= 7) {
            return Array.from({ length: totalPages }, (_, i) => i + 1);
        }

        const delta = 2;
        const range = [];
        const rangeWithDots = [];

        if (currentPage <= delta + 2) {
           
            for (let i = 1; i <= Math.min(5, totalPages); i++) {
                range.push(i);
            }
            if (totalPages > 5) {
                rangeWithDots.push(...range, '...', totalPages);
            } else {
                rangeWithDots.push(...range);
            }
        } else if (currentPage >= totalPages - delta - 1) {
            
            for (let i = totalPages - 4; i <= totalPages; i++) {
                range.push(i);
            }
            rangeWithDots.push(1, '...', ...range);
        } else {
          
            for (let i = currentPage - delta; i <= currentPage + delta; i++) {
                range.push(i);
            }
            rangeWithDots.push(1, '...', ...range, '...', totalPages);
        }

        return rangeWithDots;
    };

    const handlePageChange = (page) => {
        if (page >= 1 && page <= totalPages && page !== currentPage) {
            onPageChange(page);
        }
    };

    const getDisplayRange = () => {
        const start = ((currentPage - 1) * limit) + 1;
        const end = Math.min(currentPage * limit, totalCount);
        return { start, end };
    };

    if (totalPages <= 1) return null;

    const { start, end } = getDisplayRange();
    const visiblePages = getVisiblePages();

    return (
        <PaginationContainer>
            <NavigationButton
                disabled={currentPage === 1}
                onClick={() => handlePageChange(currentPage - 1)}
                aria-label="Предыдущая страница"
            >
                Назад
            </NavigationButton>

            {visiblePages.map((page, index) => (
                page === '...' ? (
                    <Ellipsis
                        key={`ellipsis-${index}`}
                        aria-hidden="true"
                    >
                        ...
                    </Ellipsis>
                ) : (
                    <PageButton
                        key={page}
                        $active={page === currentPage}
                        onClick={() => handlePageChange(page)}
                        aria-label={`Страница ${page}`}
                        aria-current={page === currentPage ? 'page' : undefined}
                    >
                        {page}
                    </PageButton>
                )
            ))}

            <NavigationButton
                disabled={currentPage === totalPages}
                onClick={() => handlePageChange(currentPage + 1)}
                aria-label="Следующая страница"
            >
                Вперед
            </NavigationButton>

            <PageInfo>
                Показано {start} - {end} из {totalCount}
            </PageInfo>
        </PaginationContainer>
    );
};

Pagination.defaultProps = {
    currentPage: 1,
    totalPages: 1,
    totalCount: 0,
    limit: 10,
    onPageChange: () => {}
};