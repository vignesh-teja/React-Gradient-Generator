import {Component} from 'react'
import GradientDirectionItem from '../GradientDirectionItem'
import {
  GradientContainer,
  MainHeading,
  DirectionHeading,
  DirectionContainer,
  PickColorHeading,
  ColorsContainer,
  TextColor,
  InputContainer,
  InputColor,
  GenerateButton,
} from './styledComponents'

const gradientDirectionsList = [
  {directionId: 'TOP', value: 'top', displayText: 'Top'},
  {directionId: 'BOTTOM', value: 'bottom', displayText: 'Bottom'},
  {directionId: 'RIGHT', value: 'right', displayText: 'Right'},
  {directionId: 'LEFT', value: 'left', displayText: 'Left'},
]

class GradientGenerator extends Component {
  state = {
    activeDirectionId: gradientDirectionsList[0].value,
    firstColor: '#8ae323',
    secondColor: '#014f7b',
    gradientValue: `to top, #8ae323, #014f7b`,
  }

  onChangeGradient = event => {
    event.preventDefault()
    const {firstColor, secondColor, activeDirectionId} = this.state
    this.setState({
      gradientValue: `to ${activeDirectionId}, ${firstColor}, ${secondColor}`,
    })
  }

  onChangeFirstColor = event => {
    this.setState({firstColor: event.target.value})
  }

  onChangeSecondColor = event => {
    this.setState({secondColor: event.target.value})
  }

  onToggleDirection = value => {
    this.setState({activeDirectionId: value})
  }

  render() {
    const {gradientValue, firstColor, secondColor, activeDirectionId} =
      this.state
    return (
      <GradientContainer
        onSubmit={this.onChangeGradient}
        as="form"
        gradientValue={gradientValue}
        data-testid="gradientGenerator"
      >
        <MainHeading>Generate a CSS Color Gradient</MainHeading>
        <DirectionHeading>Choose Direction</DirectionHeading>
        <DirectionContainer>
          {gradientDirectionsList.map(eachItem => (
            <GradientDirectionItem
              directionDetails={eachItem}
              key={eachItem.directionId}
              onToggleDirection={this.onToggleDirection}
              isActive={activeDirectionId === eachItem.value}
            />
          ))}
        </DirectionContainer>
        <PickColorHeading>Pick the Colors</PickColorHeading>
        <ColorsContainer>
          <TextColor>{firstColor}</TextColor>
          <TextColor>{secondColor}</TextColor>
        </ColorsContainer>
        <InputContainer>
          <InputColor
            type="color"
            onChange={this.onChangeFirstColor}
            value={firstColor}
          />
          <InputColor
            type="color"
            onChange={this.onChangeSecondColor}
            value={secondColor}
          />
        </InputContainer>
        <GenerateButton type="submit">Generate</GenerateButton>
      </GradientContainer>
    )
  }
}

export default GradientGenerator
