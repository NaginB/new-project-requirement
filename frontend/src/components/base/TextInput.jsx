import { forwardRef } from "react"

const TextInput = forwardRef((props, ref) => {
  const {
    className,
    type = "text",
    ...restProps
  } = props

  return (
    <input
      ref={ref}
      className={className || "text-input"}
      type={type}
      {...restProps}
    />
  )
})

TextInput.displayName = "TextInput"

export default TextInput


