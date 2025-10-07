import styled from 'styled-components';

export const PaginationContainer = styled.div`
    display: flex;
    justify-content: center;
    align-items: center;
    margin: 2rem 0;
    gap: 0.5rem;
    flex-wrap: wrap;
`;

export const PageButton = styled.button`
    padding: 0.5rem 1rem;
    border: 1px solid #ddd;
    background-color: ${props => props.$active ? '#007bff' : 'white'};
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
        background-color: ${props => props.$active ? '#0056b3' : '#f8f9fa'};
        transform: translateY(-1px);
    }

    &:disabled {
        opacity: 0.5;
        cursor: not-allowed;
        transform: none;
    }

    &:focus {
        outline: none;
        box-shadow: 0 0 0 2px rgba(0, 123, 255, 0.25);
    }
`;

export const PageInfo = styled.span`
    margin: 0 1rem;
    color: #666;
    font-size: 0.9rem;
    white-space: nowrap;

    @media (max-width: 768px) {
        margin: 1rem 0;
        width: 100%;
        text-align: center;
    }
`;

export const Ellipsis = styled.span`
    padding: 0.5rem;
    color: #666;
    display: flex;
    align-items: center;
    justify-content: center;
    min-width: 44px;
    height: 44px;
`;

export const NavigationButton = styled(PageButton)`
    font-weight: 500;
    
    @media (max-width: 768px) {
        padding: 0.5rem 0.75rem;
        font-size: 0.9rem;
    }
`;