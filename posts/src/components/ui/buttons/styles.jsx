import styled from "styled-components"

export const DeleteButton = styled.button`
    max-width: 100px;
   display:  flex;
   justify-content: center;
   align-items: center;
    color: #8b0202ff;    
    text-decoration: none;
    padding: 8px 16px;
    background: #ffffff;
    border: 1px solid #ddd;
    border-radius: 5px;
    margin-top: 12px;

    &:hover {
        cursor: pointer;
        color: #c3c3c3;
        background: #8b0202ff;
    }
`