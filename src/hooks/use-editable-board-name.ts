import type { ChangeEvent, FocusEvent, SubmitEvent } from 'react';
import useBoards from './use-boards';
import { useRef, useState } from 'react';
import { useBoardStore } from '@/stores/board.store';

export default function useEditableBoardName() {
  const { data } = useBoards();
  const selectedBoardId = useBoardStore((state) => state.selectedBoardId);
  const board = data?.find(({ id }) => id === selectedBoardId);
  const [boardName, setBoardName] = useState('');
  const [originalBoardName, setOriginalBoardName] = useState('');
  const [isEditingBoardName, setIsEditingBoardName] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const finishEditing = () => {
    const trimmedBoardName = boardName.trim();
    const isEmptyBoardName = !trimmedBoardName;
    if (isEmptyBoardName) {
      setBoardName(originalBoardName);
    } else {
      setBoardName(trimmedBoardName);
    }
    setIsEditingBoardName(false);
  };
  const handleBoardNameClick = () => {
    const currentName = board?.name ?? '';
    setBoardName(currentName);
    setOriginalBoardName(currentName);
    setIsEditingBoardName(true);
  };
  const handleBoardNameChange = (e: ChangeEvent<HTMLInputElement>) => {
    setBoardName(e.target.value);
  };
  const handleBoardNameSubmit = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    finishEditing();
  };
  const handleBoardNameFocus = (e: FocusEvent<HTMLInputElement>) => {
    e.target.select();
  };
  const handleBoardNameBlur = () => {
    finishEditing();
  };

  return {
    isEditingBoardName,
    inputRef,
    boardName,
    handleBoardNameSubmit,
    handleBoardNameChange,
    handleBoardNameFocus,
    handleBoardNameBlur,
    handleBoardNameClick,
  };
}
