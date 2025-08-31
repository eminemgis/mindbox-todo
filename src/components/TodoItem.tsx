import React from "react";
import styled from "styled-components";
import { Todo } from "../types/Todo";

const ItemContainer = styled.div`
  display: flex;
  align-items: center;
  padding: 15px 20px;
  border-bottom: 1px solid #f0f0f0;
  transition: background-color 0.2s;

  &:hover {
    background-color: #f9f9f9;
  }

  &:last-child {
    border-bottom: none;
  }
`;

const Checkbox = styled.input`
  margin-right: 15px;
  width: 20px;
  height: 20px;
  cursor: pointer;
  accent-color: #4caf50;
`;

const TodoText = styled.span<{ $completed: boolean }>`
  flex: 1;
  font-size: 1.1rem;
  color: ${(props) => (props.$completed ? "#888" : "#333")};
  text-decoration: ${(props) => (props.$completed ? "line-through" : "none")};
  transition: all 0.2s;
`;

const DeleteButton = styled.button`
  background: none;
  border: none;
  color: #ff5722;
  font-size: 1.2rem;
  cursor: pointer;
  padding: 5px;
  border-radius: 4px;
  transition: background-color 0.2s;

  &:hover {
    background-color: #ffebee;
  }

  &:focus {
    outline: none;
    box-shadow: 0 0 0 2px #ff5722;
  }
`;

interface TodoItemProps {
  todo: Todo;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

const TodoItem: React.FC<TodoItemProps> = ({ todo, onToggle, onDelete }) => {
  return (
    <ItemContainer>
      <Checkbox
        type="checkbox"
        checked={todo.completed}
        onChange={() => onToggle(todo.id)}
      />
      <TodoText $completed={todo.completed}>{todo.text}</TodoText>
      <DeleteButton onClick={() => onDelete(todo.id)}>×</DeleteButton>
    </ItemContainer>
  );
};

export default TodoItem;
