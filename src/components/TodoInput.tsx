import React, { useState, KeyboardEvent } from "react";
import styled from "styled-components";

const InputContainer = styled.div`
  padding: 20px;
  border-bottom: 1px solid #f0f0f0;
`;

const Input = styled.input`
  width: 100%;
  padding: 15px;
  border: none;
  outline: none;
  font-size: 1.2rem;
  font-family: inherit;

  &::placeholder {
    color: #ccc;
    font-style: italic;
  }

  &:focus {
    box-shadow: inset 0 0 0 2px #e91e63;
    border-radius: 4px;
  }
`;

interface TodoInputProps {
  onAdd: (text: string) => void;
}

const TodoInput: React.FC<TodoInputProps> = ({ onAdd }) => {
  const [text, setText] = useState("");

  const handleSubmit = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && text.trim()) {
      onAdd(text.trim());
      setText("");
    }
  };

  return (
    <InputContainer>
      <Input
        type="text"
        placeholder="What needs to be done?"
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={handleSubmit}
        autoFocus
      />
    </InputContainer>
  );
};

export default TodoInput;
