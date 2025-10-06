import React from "react";
import * as SC from './styles';

export const DeleteBtn = ({ setPostForDelete, post }) => {

    return (
        <SC.DeleteButton onClick={() => setPostForDelete(post)}>
            Удалить
        </SC.DeleteButton>
    );
};