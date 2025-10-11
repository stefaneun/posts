
import React, { useState, useRef, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
    setSearchQuery,
    setSortBy,
    setSortOrder,
    resetFilters,
    selectSearchQuery,
    selectSortBy,
    selectSortOrder
} from '../../../redux/slices/filterSlice';
import {
    FilterWrapper,
    ToggleButton,
    FilterContainer,
    SearchInput,
    Select,
    SortOrderButton,
    ResetButton,
    FilterGroup,
    FilterLabel,
    ButtonGroup
} from './styles';

export const PostsFilter = () => {
    const dispatch = useDispatch();
    const [isOpen, setIsOpen] = useState(false);
    const filterRef = useRef(null);

    const searchQuery = useSelector(selectSearchQuery);
    const sortBy = useSelector(selectSortBy);
    const sortOrder = useSelector(selectSortOrder);

    
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (filterRef.current && !filterRef.current.contains(event.target)) {
                setIsOpen(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    const handleToggle = () => {
        setIsOpen(!isOpen);
    };

    const handleSearchChange = (event) => {
        dispatch(setSearchQuery(event.target.value));
    };

    const handleSortByChange = (event) => {
        dispatch(setSortBy(event.target.value));
    };

    const handleSortOrderToggle = () => {
        dispatch(setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc'));
    };

    const handleResetFilters = () => {
        dispatch(resetFilters());
    };

    const getSortOrderIcon = () => {
        return sortOrder === 'asc' ? '↑' : '↓';
    };

    const getSortOrderLabel = () => {
        return sortOrder === 'asc' ? 'По возрастанию' : 'По убыванию';
    };

    const getToggleButtonText = () => {
        return isOpen ? 'Скрыть фильтры' : 'Показать фильтры';
    };

    const hasActiveFilters = searchQuery || sortBy !== 'title' || sortOrder !== 'asc';

    return (
        <FilterWrapper ref={filterRef}>
            <ToggleButton onClick={handleToggle}>
                <span>{getToggleButtonText()}</span>
                {hasActiveFilters && (
                    <span style={{
                        background: '#fff',
                        color: '#8b0202',
                        borderRadius: '50%',
                        width: '20px',
                        height: '20px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '12px',
                        fontWeight: 'bold'
                    }}>
                        !
                    </span>
                )}
            </ToggleButton>

            <FilterContainer $isOpen={isOpen}>
                
                <FilterGroup>
                    <FilterLabel htmlFor="search">Поиск по названию и тексту:</FilterLabel>
                    <SearchInput
                        id="search"
                        type="text"
                        placeholder="Введите название или текст..."
                        value={searchQuery}
                        onChange={handleSearchChange}
                    />
                </FilterGroup>

                
                <FilterGroup>
                    <FilterLabel htmlFor="sort-by">Сортировать по:</FilterLabel>
                    <Select
                        id="sort-by"
                        value={sortBy}
                        onChange={handleSortByChange}
                    >
                        <option value="title">Названию</option>
                        <option value="id">ID</option>
                    </Select>
                </FilterGroup>

                
                <FilterGroup>
                    <FilterLabel>Порядок сортировки:</FilterLabel>
                    <SortOrderButton
                        onClick={handleSortOrderToggle}
                        title="Изменить порядок сортировки"
                    >
                        <span>{getSortOrderIcon()}</span>
                        {getSortOrderLabel()}
                    </SortOrderButton>
                </FilterGroup>

                <ButtonGroup>
                    <ResetButton
                        onClick={handleResetFilters}
                        disabled={!hasActiveFilters}
                    >
                        Сбросить
                    </ResetButton>
                </ButtonGroup>
            </FilterContainer>
        </FilterWrapper>
    );
};