import styled from 'styled-components'

export const AppContainer = styled.div`
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
`

export const Heading = styled.h1`
  color: #1e293b;
  font-family: Roboto;
`

export const ButtonList = styled.ul`
  display: flex;
  list-style-type: none;
  padding: 0;
`

export const ButtonItem = styled.li`
  margin: 10px;
`

export const LanguageButton = styled.button`
  background-color: ${props => (props.isActive ? '#db1c48' : '#ffffff')};
  color: ${props => (props.isActive ? '#ffffff' : '#db1c48')};
  border: 1px solid #db1c48;
  padding: 10px 20px;
  border-radius: 20px;
  cursor: pointer;
`

export const GreetingImage = styled.img`
  width: 300px;
  margin-top: 30px;
`
