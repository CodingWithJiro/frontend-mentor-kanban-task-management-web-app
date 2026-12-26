import useEmptyColumn from '@/hooks/use-empty-column';
import EditBoardModal from '../board/edit-board-modal';
import ModalPortal from '../ui/modal-portal';

export default function EmptyColumn() {
  const {
    boardToEdit,
    columnsToEdit,
    handleOpenEditBoardModal,
    handleCloseEditBoardModal,
  } = useEmptyColumn();

  return (
    <>
      <div className="flex h-full flex-col items-center justify-center gap-6 px-4 md:gap-8">
        <p className="text-heading-l text-medium-gray text-center font-bold transition-colors">
          This board is empty. Create a new column to get started.
        </p>
        <button
          type="button"
          onClick={handleOpenEditBoardModal}
          className="bg-main-purple text-heading-m hover:bg-main-purple-hover focus-visible:outline-main-purple cursor-pointer rounded-3xl px-4.5 py-4 font-bold text-white outline-2 outline-offset-4 outline-transparent transition-colors"
        >
          + Add New Column
        </button>
      </div>
      {boardToEdit && columnsToEdit && (
        <ModalPortal>
          <EditBoardModal
            key={boardToEdit.id}
            handleCloseEditBoardModal={handleCloseEditBoardModal}
            selectedBoard={boardToEdit}
            columns={columnsToEdit}
          />
        </ModalPortal>
      )}
    </>
  );
}
