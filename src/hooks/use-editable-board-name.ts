import type {
  ChangeEvent,
  FocusEvent,
  SubmitEvent,
  KeyboardEvent,
} from 'react';
import { useRef, useState } from 'react';
import { useBoardStore } from '@/stores/board.store';
import useBoards from './use-boards';
import useUpdateBoard from './use-update-board';
import useCreateBoard from './use-create-board';

export default function useEditableBoardName() {
  const { data } = useBoards();
  const { mutate } = useUpdateBoard();
  const { mutate: mutateCreateBoard } = useCreateBoard();
  const selectedBoardId = useBoardStore((state) => state.selectedBoardId);
  const [boardName, setBoardName] = useState('');
  const [isEditingBoardName, setIsEditingBoardName] = useState(false);
  const isCancellingRef = useRef(false);

  const board = data?.find(({ id }) => id === selectedBoardId);
  const hasNoBoards = data?.length === 0;
  const finalBoardName = hasNoBoards ? 'Create new board' : (board?.name ?? '');

  const finishEditing = () => {
    const trimmedBoardName = boardName.trim();
    const isEmptyBoardName = !trimmedBoardName;
    if (isEmptyBoardName) {
      setIsEditingBoardName(false);
      return;
    }
    if (hasNoBoards) {
      mutateCreateBoard(trimmedBoardName, {
        onSuccess: () => {
          setIsEditingBoardName(false);
        },
      });
      return;
    }
    const isInvalidBoard = !board;
    const isInvalidSelectedBoardId = selectedBoardId === null;
    if (isInvalidBoard || isInvalidSelectedBoardId) {
      setIsEditingBoardName(false);
      return;
    }
    const isSameBoardName = trimmedBoardName === board.name;
    if (isSameBoardName) {
      setIsEditingBoardName(false);
      return;
    }
    mutate({
      boardId: selectedBoardId,
      boardName: trimmedBoardName,
    });
    setIsEditingBoardName(false);
  };
  const handleBoardNameClick = () => {
    isCancellingRef.current = false;
    setBoardName(board?.name ?? '');
    setIsEditingBoardName(true);
  };
  const handleBoardNameChange = (e: ChangeEvent<HTMLInputElement>) => {
    setBoardName(e.target.value);
  };
  const handleBoardNameSubmit = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    finishEditing();
  };
  const handleBoardNameKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Escape') {
      isCancellingRef.current = true;
      setIsEditingBoardName(false);
    }
  };
  const handleBoardNameFocus = (e: FocusEvent<HTMLInputElement>) => {
    e.target.select();
  };
  const handleBoardNameBlur = () => {
    if (isCancellingRef.current) {
      isCancellingRef.current = false;
      return;
    }
    finishEditing();
  };

  return {
    isEditingBoardName,
    boardName,
    finalBoardName,
    handleBoardNameSubmit,
    handleBoardNameChange,
    handleBoardNameFocus,
    handleBoardNameBlur,
    handleBoardNameClick,
    handleBoardNameKeyDown,
  };
}
