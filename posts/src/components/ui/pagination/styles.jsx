import styled from 'styled-components';

export const PaginationContainer = styled.div`
    display: flex;
    justify-content: center;
    align-items: center;
    margin: 32px 0;
    gap: 8px;
`;

export const PageButton = styled.button`
    padding: 8px 16px;
    border: 1px solid #ddd;
    background-color: ${props => props.$active ? '#8b0202ff' : 'white'};
    color: ${props => props.$active ? 'white' : '#333'};
    cursor: pointer;
    border-radius: 4px;
    transition: all 0.2s;
    min-width: 44px;
    height: 44px;
    display: flex;
    align-items: center;
    justify-content: center;

    &:hover:not(:disabled) {
        background-color: ${props => props.$active ? '#8b0202ff' : '#f8f9fa'};
        transform: translateY(-1px);
    }

    &:disabled {
        opacity: 0.5;
        cursor: not-allowed;
        transform: none;
    }

    &:focus {
        outline: none;
        box-shadow: 0 0 0 2px rgba(248, 195, 195, 0.5);
    }
`;

export const Ellipsis = styled.span`
    padding: 8px;
    color: #666;
    display: flex;
    align-items: center;
    justify-content: center;
    min-width: 44px;
    height: 44px;
`;

export const NavigationButton = styled(PageButton)`
    font-weight: 500;
`;