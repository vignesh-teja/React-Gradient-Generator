// Write your code here
import {DirectionItem, GradientButton} from './styledComponents'

const GradientDirectionItem = props => {
  const {directionDetails, onToggleDirection, isActive} = props
  const {value, displayText} = directionDetails
  const onChangeDirectionItem = () => {
    onToggleDirection(value)
  }
  return (
    <DirectionItem>
      <GradientButton
        type="button"
        onClick={onChangeDirectionItem}
        isActive={isActive}
      >
        {displayText}
      </GradientButton>
    </DirectionItem>
  )
}

export default GradientDirectionItem
