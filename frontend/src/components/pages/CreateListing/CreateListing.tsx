import "./CreateListing.scss"
import RichTextEditor from "../../shared/RichTextEditor/RichTextEditor";
import { useMutation, useQuery } from "@apollo/client/react";
import LoadingSpinner from "../../shared/LoadingSpinner/LoadingSpinner";
import { useForm, Controller } from "react-hook-form"
import { useRef } from "react";
import ImageUpload from "../../shared/ImageUpload/ImageUpload";
import FileWithPreview from "../../../interfaces/file-with-preview.interface";
import Joi from "joi";
import { joiResolver } from "@hookform/resolvers/joi";
import { CREATE_LISTING, GET_CATEGORIES } from "./CreateListing.graph";
import { getImageUploadUrl } from "../../../helpers/Image-helpers";
import InputsWithFiles from "../../../interfaces/inputs-with-files.interface";
import { useNavigate } from "react-router";
import Message from "../../shared/Message/Message";

function CreateListing() {
    const navigate = useNavigate();

    const categories = useQuery(GET_CATEGORIES);
    const [createListing] = useMutation(CREATE_LISTING);

    const schema = Joi.object({
        title: Joi.string().min(12).max(100).required(),
        description: Joi.string().min(20).required(),
        price: Joi.number().min(0.01).max(1000000.00).required(),
        hasCollection: Joi.boolean().optional(),
        hasDelivery: Joi.boolean().optional(),
        postageCost: Joi.number().min(0.00).max(500.00),
        categoryId: Joi.number(),
        files: Joi.optional()
    });

    const formRef = useRef(null);

    const {
        register,
        handleSubmit, 
        formState: { errors },
        control
    } = useForm({
        resolver: joiResolver(schema)
    });

    if (categories.loading) return <LoadingSpinner />

    if (categories.error) return <Message title="Error" message="Could not retrieve data" />

    const categoryOptions = categories.data?.categories?.map((x) => { 
        return (
            <option key={x?.id} value={x?.id}>{x?.name}</option>
        )
    });

    async function submit(data) {
        var listing: InputsWithFiles = {...data};
        listing.postageCost = +listing.postageCost;
        listing.price = +listing.price;
        listing.statusId = 0;
        listing.categoryId = +listing!.categoryId!;
        delete listing.files;

        const filesToUpload = data.files.filter(x => !x.dbId);

        let newListingId = 0;

        createListing({variables: {listing: listing}}).then(async result => {
            newListingId = parseInt(result.data.createListing.id);
            return postImages([...filesToUpload], parseInt(result.data.createListing.id));
        }).then(() => {
            navigate(`/listing/${newListingId}`);
        })
    }

    async function postImages(data: FileWithPreview[], listingId: number) {       
        const promises = data.map(async file => {
            return postImage(file, listingId);
        });

        return Promise.all(promises);
    }

    async function postImage(file: FileWithPreview, listingId: number) {
        const formData = new FormData();

        formData.append("files", file.file)
        formData.append("main", file.main.toString());
        formData.append("sortOrder", file.sortOrder.toString());

        try {
            await fetch(getImageUploadUrl(listingId), {
                method: "POST",
                headers: {
                    "Authorization": localStorage.getItem("token") ?? ""
                },
                body: formData
            });
        } 
        catch (e) {
            console.log(e);
        }
    }

    return (
        <div className="create-listing-page">
            <h1>Create Listing</h1>
            <div className="create-listing-form">
                <form ref={formRef} onSubmit={handleSubmit(submit)}>
                    <div className="input-group">
                        <label>Title</label>
                        <div className="input-and-error">
                            <input className={errors.title && "input-error"} {...register("title")} type="text"></input>
                            <span>{errors.title?.message.toString()}</span>
                        </div>
                    </div>
                    <div className="input-group">
                        <label className="delivery-label">Delivery</label><input {...register("hasDelivery")} type="checkbox" className="delivery"></input>
                    </div>
                    <div className="input-group">
                        <label className="collection-label">Collection</label><input {...register("hasCollection")} type="checkbox" className="collection"></input>
                    </div>
                    <div className="input-group">
                        <label className="price-label">Price</label>
                        <div className="input-and-error">
                            <input className={errors.price && "input-error"} {...register("price")} type="text"></input>
                            <span>{errors.price?.message.toString()}</span>
                        </div>
                    </div>
                    <div className="input-group">
                        <label className="postage-label">Postage</label>
                        <div className="input-and-error">
                            <input className={errors.postageCost && "input-error"} {...register("postageCost")} type="text"></input>
                            <span>{errors.postageCost?.message.toString()}</span>
                        </div>
                    </div>
                    <div className="input-group">
                        <label className="category-label">Category</label>
                        <select {...register("categoryId")} className="category">
                            {categoryOptions}
                        </select>
                    </div>
                    <div className="input-group">
                        <label className="description-label">Description</label>
                        <div className="input-and-error">
                            <div className="rte">
                                <Controller
                                    name="description"
                                    control={control}
                                    defaultValue={null}
                                    render={({ field: { onChange, value } }) => <RichTextEditor value={value} onChange={(e) => onChange(e)}/>}
                                />
                            </div>
                            <span>{errors.description?.message.toString()}</span>
                        </div>
                    </div>     
                    <div className="input-group">
                        <Controller
                            name="files"
                            control={control}
                            defaultValue={null}
                            render={({ field: { onChange, value } }) => <ImageUpload maxFileSizeMb={6} maxImages={10} value={value} onChange={(e) => onChange(e)}/>}
                        />
                    </div>
                    <button type="submit">Create</button>
                </form>
            </div>
        </div>
    )
}

export default CreateListing;