import React from "react";
import styled from "styled-components";
import { FilterType } from "../types/Todo";

const FooterContainer = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 15px 20px;
  border-top: 1px solid #f0f0f0;
  background-color: #fafafa;
  border-radius: 0 0 8px 8px;
`;

const ItemsLeft = styled.span`
  color: #666;
  font-size: 0.9rem;
`;

const FilterButtons = styled.div`
  display: flex;
  gap: 5px;
`;

const FilterButton = styled.button<{ $active: boolean }>`
  padding: 5px 10px;
  border: 1px solid ${(props) => (props.$active ? "#e91e63" : "#ddd")};
  background: ${(props) => (props.$active ? "#e91e63" : "white")};
  color: ${(props) => (props.$active ? "white" : "#666")};
  border-radius: 4px;
  cursor: pointer;
  font-size: 0.9rem;
  transition: all 0.2s;

  &:hover {
    border-color: #e91e63;
    color: ${(props) => (props.$active ? "white" : "#e91e63")};
  }

  &:focus {
    outline: none;
    box-shadow: 0 0 0 2px #e91e63;
  }
`;

const ClearButton = styled.button`
  padding: 5px 10px;
  border: 1px solid #ddd;
  background: white;
  color: #666;
  border-radius: 4px;
  cursor: pointer;
  font-size: 0.9rem;
  transition: all 0.2s;

  &:hover {
    border-color: #ff5722;
    color: #ff5722;
  }

  &:focus {
    outline: none;
    box-shadow: 0 0 0 2px #ff5722;
  }
`;

interface TodoFooterProps {
  activeCount: number;
  filter: FilterType;
  onFilterChange: (filter: FilterType) => void;
  onClearCompleted: () => void;
  hasCompleted: boolean;
}

const TodoFooter: React.FC<TodoFooterProps> = ({
  activeCount,
  filter,
  onFilterChange,
  onClearCompleted,
  hasCompleted,
}) => {
  const getItemsText = (count: number) => {
    if (count === 1) return "1 item left";
    return `${count} items left`;
  };

  return (
    <FooterContainer>
      <ItemsLeft>{getItemsText(activeCount)}</ItemsLeft>

      <FilterButtons>
        <FilterButton
          $active={filter === "all"}
          onClick={() => onFilterChange("all")}
        >
          All
        </FilterButton>
        <FilterButton
          $active={filter === "active"}
          onClick={() => onFilterChange("active")}
        >
          Active
        </FilterButton>
        <FilterButton
          $active={filter === "completed"}
          onClick={() => onFilterChange("completed")}
        >
          Completed
        </FilterButton>
      </FilterButtons>

      {hasCompleted && (
        <ClearButton onClick={onClearCompleted}>Clear completed</ClearButton>
      )}
    </FooterContainer>
  );
};

export default TodoFooter;
