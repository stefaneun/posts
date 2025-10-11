import styled from 'styled-components';

export const FilterWrapper = styled.div`
    position: relative;
    margin-bottom: 24px;
`;

export const ToggleButton = styled.button`
    padding: 10px 20px;
    border: 1px solid #8b0202;
    border-radius: 8px;
    background-color: #8b0202;
    color: white;
    font-size: 14px;
    cursor: pointer;
    transition: all 0.2s;
    display: flex;
    align-items: center;
    gap: 8px;

    &:hover {
        background-color: #550101;
        border-color: #550101;
    }

    &:focus {
        outline: none;
        box-shadow: 0 0 0 2px rgba(139, 2, 2, 0.25);
    }
`;

export const FilterContainer = styled.div`
    flex-direction: column;
    display: ${props => props.$isOpen ? 'flex' : 'none'};
    align-items: flex-start;
    position: absolute;
    top: 100%;
    left: 0;
    gap: 16px;
    margin-top: 8px;
    padding: 20px;
    background-color: white;
    border: 1px solid #e0e0e0;
    border-radius: 8px;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
    z-index: 1000;
    min-width: 300px;
`;

export const SearchInput = styled.input`
    padding: 10px 16px;
    border: 1px solid #ddd;
    border-radius: 8px;
    font-size: 14px;
    transition: all 0.2s;
    background: white;

    &:focus {
        outline: none;
        border-color: #8b0202;
        box-shadow: 0 0 0 2px rgba(139, 2, 2, 0.25);
    }

    &::placeholder {
        color: #999;
    }
`;

export const Select = styled.select`
    padding: 10px 16px;
    border: 1px solid #ddd;
    border-radius: 8px;
    background-color: white;
    font-size: 14px;
    width: 100%;
    cursor: pointer;
    transition: all 0.2s;

    &:focus {
        outline: none;
        border-color: #8b0202;
        box-shadow: 0 0 0 2px rgba(139, 2, 2, 0.25);
    }

    &:hover {
        border-color: #8b0202;
    }
`;

export const SortOrderButton = styled.button`
    padding: 10px 16px;
    border: 1px solid #8b0202;
    border-radius: 8px;
    background-color: #8b0202;
    color: white;
    font-size: 14px;
    cursor: pointer;
    transition: all 0.2s;
    display: flex;
    align-items: center;
    gap: 8px;
    width: 100%;

    &:hover {
        background-color: #550101;
        border-color: #550101;
    }

    &:focus {
        outline: none;
        box-shadow: 0 0 0 2px rgba(139, 2, 2, 0.25);
    }
`;

export const ResetButton = styled.button`
    padding: 10px 20px;
    border: 1px solid #8b0202;
    border-radius: 8px;
    background-color: white;
    color: #8b0202;
    font-size: 14px;
    cursor: pointer;
    transition: all 0.2s;
    width: 100%;

    &:hover {
        background-color: #8b0202;
        color: white;
    }

    &:focus {
        outline: none;
        box-shadow: 0 0 0 2px rgba(139, 2, 2, 0.25);
    }

    &:disabled {
        opacity: 0.6;
        cursor: not-allowed;
        border-color: #ccc;
        color: #ccc;
        
        &:hover {
            background-color: white;
            color: #ccc;
        }
    }
`;

export const FilterGroup = styled.div`
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 8px;
    width: 100%;
`;

export const FilterLabel = styled.label`
    font-size: 14px;
    font-weight: 500;
    color: #333;
    white-space: nowrap;
`;

export const ButtonGroup = styled.div`
    display: flex;
    gap: 8px;
    width: 100%;
    
    & > * {
        flex: 1;
    }
`;