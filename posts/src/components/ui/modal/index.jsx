import React from "react";
import * as SC from "./styles";

const Modal = ({ onDeletePost, postForDelete, setPostForDelete }) => {
    if (!postForDelete) return null;

    return (
        <SC.ModalWrapper>
            <SC.Modal>
                <div>Вы точно хотите удалить пост c id {postForDelete.id}?</div>
                <SC.BtnWrapper>
                    <SC.DeleteButton onClick={onDeletePost}>
                        Удалить
                    </SC.DeleteButton>
                    <SC.CancelButton onClick={() => setPostForDelete(null)}>
                        Отмена
                    </SC.CancelButton>
                </SC.BtnWrapper>
            </SC.Modal>
        </SC.ModalWrapper>
    );
};

export default Modal;