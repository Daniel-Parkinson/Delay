import "./AccountDetails.scss";
import AddressForm from "./AddressForm/AddressForm";

function AccountDetails() {
  return (
    <div className="account-details">
      <h1>Your Personal Details</h1>
      <AddressForm />
    </div>
  )
}

export default AccountDetails;