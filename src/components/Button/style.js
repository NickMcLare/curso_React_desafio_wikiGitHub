import styled from "styled-components";

export const ButtonContainer = styled.div `
    background-color: #FAFAFA;
    border: 1px solid #FAFAFA;
    color: black;
    border-radius: 20px;

    height: 62px;
    width: 80%;

    margin: 20px;

    display: flex;
    justify-content: center; 
    align-items: center;

    &:hover {
        background-color: #FAFAFA40;
        cursor: pointer;
    }
`