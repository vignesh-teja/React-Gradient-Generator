import styled from 'styled-components'

export const GradientContainer = styled.form`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  background-image: linear-gradient(${props => props.gradientValue});
  height: 100vh;
  background-size: cover;
`

// '#014f7b'

export const MainHeading = styled.h1`
  font-family: Roboto;
  font-size: 23px
  text-align: center;
  color: #ffffff;
  font-weight: bold;
  margin-bottom: 12px;
`

export const DirectionHeading = styled.p`
  font-family: Roboto;
  text-align: center;
  color: #ededed;
  margin-bottom: 12px;
  font-size: 20px;
`

export const DirectionContainer = styled.ul`
  display: flex;
  align-items: center;
  align-self: center;
  padding-right: 0px;
  margin-right: 0px;
  list-style-type: none;
`

export const PickColorHeading = styled.p`
  font-family: Roboto;
  text-align: center;
  color: #ededed;
  margin-bottom: 12px;
  font-size: 20px;
`

export const ColorsContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 55px;
  align-self: center;
`

export const TextColor = styled.p`
  font-family: Roboto;
  color: #ffffff;
  font-size: 14px;
`

export const InputContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 25px;
  align-self: center;
`

export const InputColor = styled.input`
  border: none;
  height: 40px;
  width: 100px;
  cursor: pointer;
  appearance: none;
  background-color: transparent;
`

export const GenerateButton = styled.button`
  height: 35px;
  width: 100px;
  border: 0px;
  border-radius: 5px;
  background-color: #00c9b7;
  color: #1e293b;
  font-family: Roboto;
  align-self: center;
  margin-top: 10px;
  font-size: 15px;
`
