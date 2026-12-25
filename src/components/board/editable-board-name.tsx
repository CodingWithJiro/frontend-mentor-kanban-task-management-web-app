'use client';

import useEditableBoardName from '@/hooks/use-editable-board-name';

export default function EditableBoardName() {
  const {
    isEditingBoardName,
    boardName,
    finalBoardName,
    handleBoardNameBlur,
    handleBoardNameChange,
    handleBoardNameClick,
    handleBoardNameFocus,
    handleBoardNameSubmit,
    handleBoardNameKeyDown,
  } = useEditableBoardName();

  return (
    <>
      {isEditingBoardName ? (
        <form onSubmit={handleBoardNameSubmit}>
          <label htmlFor="board-name" className="sr-only">
            Board name
          </label>

          <input
            className="text-heading-l text-foreground focus-visible:outline-main-purple bg-transparent font-bold outline-offset-4 outline-transparent transition-colors"
            id="board-name"
            size={12}
            type="text"
            maxLength={50}
            value={boardName}
            onChange={handleBoardNameChange}
            onBlur={handleBoardNameBlur}
            onFocus={handleBoardNameFocus}
            onKeyDown={handleBoardNameKeyDown}
            autoFocus
          />
        </form>
      ) : (
        <button
          type="button"
          className="focus-visible:outline-main-purple hover:outline-main-purple cursor-pointer rounded-xs outline-2 outline-offset-4 outline-transparent transition-colors"
          onClick={handleBoardNameClick}
          aria-label={`Edit board name: ${finalBoardName}`}
        >
          <h2
            className="text-heading-l xs:max-w-45 max-w-30 truncate font-bold transition-colors"
            title={finalBoardName}
          >
            {finalBoardName}
          </h2>
        </button>
      )}
    </>
  );
}
