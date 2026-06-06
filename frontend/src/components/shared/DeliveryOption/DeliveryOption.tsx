import "./DeliveryOption.scss";


function DeliveryOption(props: { name: string, available: boolean, fixedWidth: boolean}) {
  return (
    <div className="delivery-option">
            <span className={"option-title " + (props.fixedWidth ? "fixed-width" : "")}>{props.name}</span>
            <span className={"option-allowed " + (props.available ? "allowed" : "not-allowed")}>{props.available ? "✓" : "X"}</span>
    </div>
  )
}

export default DeliveryOption;
