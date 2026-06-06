import "./AddressForm.scss";
import { useMutation, useQuery } from "@apollo/client/react";
import { useForm } from "react-hook-form"

import Joi from "joi"
import { joiResolver } from "@hookform/resolvers/joi"
import { GET_USER, SET_ADDRESS } from "./AddressForm.graph.ts";
import LoadingSpinner from "../../../../shared/LoadingSpinner/LoadingSpinner.tsx";
import { AddressInput } from "../../../../../types/__generated__/graphql.ts";

const schema = Joi.object({
    number: Joi.number().optional().allow(null).min(0).max(9999).message("test").label("House number"),
    name: Joi.string().allow("").max(60).label("House name"),
    street: Joi.string().min(1).max(60).required().label("Street"),
    town: Joi.string().min(1).max(30).required().label("Town"),
    locality: Joi.string().min(1).max(30).required().label("Locality"),
    postcode: Joi.string().min(1).max(30).required().regex(/^[a-z]{1,2}\d[a-z\d]?\s*\d[a-z]{2}$/i).message('"Postcode" is not a valid postcode').label("Postcode"),
    country: Joi.string().min(1).max(100).required().label("Country"),
});

function AddressForm() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: joiResolver(schema)
  })
  
  const onSubmit = (data) => submit(data)

  const user = useQuery(GET_USER);
  const [ editUser ] = useMutation(SET_ADDRESS, {
    refetchQueries: [ GET_USER ]
  });

  if (user.loading) return (
    <div className="address-form">
      <LoadingSpinner />
    </div>
  )

  if (user.error) {
    if(user.error.message == "You are not authorized to perform this action.") {
      return (
        <div className="address-form">
          <p className="error-message">Please sign in</p>
        </div>
      )
    };

    return (
      <div className="address-form">
        <p className="error-message">Unable to load your details. Please try again later.</p>
      </div>
    )
  }

  function submit(data: AddressInput) {
    // var address: AddressInput = data;
    data.number = +data!.number!;
    if(data.number === 0){
      data.number = null;
    } 
    editUser({variables: {address: data}});
  }

  return (
    <div className="address-form">
      <div className="input-group">
        <label className="detail-label">Name</label><input disabled type="text" defaultValue={(user.data?.me?.forename ?? "").concat(" " + user.data?.me?.surname)} className="detail"></input>
      </div>
      <div className="input-group">
        <label className="detail-label">Email</label><input disabled type="text" defaultValue={user.data?.me?.email ?? ""} className="detail" />
      </div>
      <div className="divider"></div>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="input-group">
          <label>House number</label>
          <div className="input-and-error">
            <input className={errors.number && "input-error"} type="number" defaultValue={user.data?.me?.address?.number ?? ""} {...register("number")}></input>
            <span>{errors.number?.message.toString()}</span>
          </div>
        </div>
        <div className="input-group">
          <label>House name</label>
          <div className="input-and-error">
            <input className={errors.name && "input-error"} type="text" defaultValue={user.data?.me?.address?.name ?? ""} {...register("name")}></input>
            <span>{errors.name?.message.toString()}</span>
          </div>
        </div>
        <div className="input-group">
          <label>Street</label>
          <div className="input-and-error">
            <input className={errors.street && "input-error"} type="text" defaultValue={user.data?.me?.address?.street ?? ""} {...register("street")}></input>
            <span>{errors.street?.message.toString()}</span>
          </div>
        </div>
        <div className="input-group">
          <label>Town</label>
          <div className="input-and-error">
            <input className={errors.town && "input-error"} type="text" defaultValue={user.data?.me?.address?.town ?? ""} {...register("town")}></input>
            <span>{errors.town?.message.toString()}</span>
          </div>
        </div>
        <div className="input-group">
          <label>Locality</label>
          <div className="input-and-error">
            <input className={errors.locality && "input-error"} type="text" defaultValue={user.data?.me?.address?.locality ?? ""} {...register("locality")}></input>
            <span>{errors.locality?.message.toString()}</span>
          </div>
        </div>
        <div className="input-group">
          <label>Postcode</label>
          <div className="input-and-error">
            <input className={errors.postcode && "input-error"} type="text" defaultValue={user.data?.me?.address?.postcode ?? ""} {...register("postcode")}></input>
            <span>{errors.postcode?.message.toString()}</span>
          </div>
        </div>
        <div className="input-group">
          <label>Country</label>
          <div className="input-and-error">
            <input className={errors.country && "input-error"} type="text" defaultValue={user.data?.me?.address?.country ?? ""} {...register("country")}></input>
            <span>{errors.country?.message.toString()}</span>
          </div>
        </div>
        <button type="submit">Submit</button>
      </form>
    </div>
  )
}

export default AddressForm;
