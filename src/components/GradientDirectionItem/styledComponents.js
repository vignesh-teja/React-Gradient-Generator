import styled from 'styled-components'

export const DirectionItem = styled.li`
  list-style-type: none;
  margin-right: 10px;
`

export const GradientButton = styled.button`
  height: 35px;
  width: 90px;
  color: ${props => (props.isActive ? '#1e293b' : '#1e293b')};
  background-color: ${props => (props.isActive ? '#ffffff' : '')};
  opacity: ${props => (props.isActive ? 1 : 0.5)};
  font-family: Roboto;
  border: 0px;
  border-radius: 5px;
  font-size: 15px;
`
