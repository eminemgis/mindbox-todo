import React from "react";
import styled from "styled-components";
import { Todo } from "../types/Todo";
import TodoItem from "./TodoItem";

const ListContainer = styled.div`
  min-height: 50px;
`;

const EmptyMessage = styled.div`
  padding: 30px 20px;
  text-align: center;
  color: #888;
  font-style: italic;
`;

interface TodoListProps {
  todos: Todo[];
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

const TodoList: React.FC<TodoListProps> = ({ todos, onToggle, onDelete }) => {
  if (todos.length === 0) {
    return (
      <ListContainer>
        <EmptyMessage>No tasks to display</EmptyMessage>
      </ListContainer>
    );
  }

  return (
    <ListContainer>
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggle={onToggle}
          onDelete={onDelete}
        />
      ))}
    </ListContainer>
  );
};

export default TodoList;
