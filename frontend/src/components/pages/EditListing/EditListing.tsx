import "./EditListing.scss"
import RichTextEditor from "../../shared/RichTextEditor/RichTextEditor";
import { useMutation, useQuery } from "@apollo/client/react";
import LoadingSpinner from "../../shared/LoadingSpinner/LoadingSpinner";
import { useForm, Controller } from "react-hook-form"
import { useRef } from "react";
import ImageUpload from "../../shared/ImageUpload/ImageUpload";
import FileWithPreview from "../../../interfaces/file-with-preview.interface";
import { useNavigate, useParams } from "react-router";
import { joiResolver } from "@hookform/resolvers/joi";
import Joi from "joi";
import { EDIT_LISTING, GET_CATEGORIES, GET_LISTING, REMOVE_IMAGES, UPDATE_IMAGE } from "./EditListing.graph";
import InputsWithFiles from "../../../interfaces/inputs-with-files.interface";
import { getImageUploadUrl } from "../../../helpers/Image-helpers";
import Message from "../../shared/Message/Message";

function CreateListing() {
    const params = useParams();
    const navigate = useNavigate();

    const categories = useQuery(GET_CATEGORIES);
    const existingListing = useQuery(GET_LISTING, { variables: { id: parseInt(params!.id!) }});
    const [editListing] = useMutation(EDIT_LISTING);

    const [updateImageDetails] = useMutation(UPDATE_IMAGE);
    const [removeUnusedImages] = useMutation(REMOVE_IMAGES);

    const schema = Joi.object({
        title: Joi.string().min(12).max(100).required(),
        description: Joi.string().min(20).required(),
        price: Joi.number().min(0.01).max(1000000.00).required(),
        hasCollection: Joi.boolean().optional(),
        hasDelivery: Joi.boolean().optional(),
        postageCost: Joi.number().min(0.00).max(500.00),
        categoryId: Joi.number(),
        files: Joi.optional(),
    });

    const formRef = useRef(null);

    const {
        register,
        handleSubmit, 
        formState: { errors },
        control
    } = useForm({
        resolver: joiResolver(schema)
    })

    if (categories.loading || existingListing.loading) return <LoadingSpinner />

    if (categories.error || existingListing.error) return <Message title="Error" message="Could not retrieve data" />

    const categoryOptions = categories.data?.categories?.map((x) => { 
        return (
            <option key={x?.id} value={x?.id}>{x?.name}</option>
        )
    });

    async function submit(data) {
        var listing: InputsWithFiles = {...data};
        listing.postageCost = +listing.postageCost;
        listing.price = +listing.price;
        listing.statusId = Number(existingListing.data.listing.status.id);
        listing.categoryId = +listing!.categoryId!;
        delete listing.files;

        const filesToUpload = data.files.filter(x => !x.dbId);
        const filesToUpdate = data.files.filter(x => x.dbId);

        const remainingIds = data.files.filter(x => x.dbId).map(x => {return parseInt(x.dbId)});

        const listingId = parseInt(existingListing.data.listing.id);

        editListing({variables: {listingId: listingId, listing: listing}}).then(async () => {
            return removeUnusedImages({variables: {remainingImages: remainingIds, listingId: listingId}})
        }).then(() => {
            return Promise.all([updateExistingImages([...filesToUpdate], listingId), postImages([...filesToUpload], listingId)]);
        }).finally(() => {
            navigate(`/listing/${listingId}`);
            window.location.reload();
        });
    }

    async function updateExistingImages(data: FileWithPreview[], listingId: number) {
        const promises = data.map(async file => {
            return updateImage(file, listingId);
        });

        return Promise.all(promises);
    }

    async function updateImage(file: FileWithPreview, listingId: number) {
        return updateImageDetails({variables: {listingId: listingId, imageId: Number(file.dbId), sortOrder: file.sortOrder, main: file.main}})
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

    return(
        <div className="edit-listing-page">
            <h1>Edit Listing</h1>
            <div className="edit-listing-form">
                <form ref={formRef} onSubmit={handleSubmit(submit)}>
                    <div className="input-group">
                        <label>Title</label>
                        <div className="input-and-error">
                            <input className={errors.title && "input-error"} {...register("title")} type="text" defaultValue={existingListing.data.listing.title}></input>
                            <span>{errors.title?.message.toString()}</span>
                        </div>
                    </div>
                    <div className="input-group">
                        <label className="delivery-label">Delivery</label><input {...register("hasDelivery")} defaultChecked={existingListing.data.listing.hasDelivery} type="checkbox" className="delivery"></input>
                    </div>
                    <div className="input-group">
                        <label className="collection-label">Collection</label><input {...register("hasCollection")} defaultChecked={existingListing.data.listing.hasCollection} type="checkbox" className="collection"></input>
                    </div>
                    <div className="input-group">
                        <label className="price-label">Price</label>
                        <div className="input-and-error">
                            <input className={errors.price && "input-error"} {...register("price")} type="text" defaultValue={existingListing.data.listing.price}></input>
                            <span>{errors.price?.message.toString()}</span>
                        </div>
                    </div>
                    <div className="input-group">
                        <label className="postage-label">Postage</label>
                        <div className="input-and-error">
                            <input className={errors.postageCost && "input-error"} {...register("postageCost")} type="text" defaultValue={existingListing.data.listing.postageCost}></input>
                            <span>{errors.postageCost?.message.toString()}</span>
                        </div>
                    </div>
                    <div className="input-group">
                        <label className="category-label">Category</label>
                        <select {...register("categoryId")} className="category" defaultValue={existingListing.data.listing.category.id}> 
                            {categoryOptions}
                        </select>
                    </div>
                    <div className="input-group">
                        <label className="description-label">Description</label>
                        <div className="input-and-error">
                            <div className="rte">
                                {/* <RichTextEditor editor={editor} /> */}
                                <Controller
                                    name="description"
                                    control={control}
                                    defaultValue={existingListing.data.listing.description}
                                    render={({ field: { onChange, value } }) => <RichTextEditor initialValue={value} value={value} onChange={(e) => onChange(e)}/>}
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
                            render={({ field: { onChange, value } }) => <ImageUpload initialImages={existingListing.data.listing.images} maxFileSizeMb={6} maxImages={10} value={value} onChange={(e) => onChange(e)}/>}
                        />
                    </div>
                    <button type="submit">Submit</button>
                </form>
            </div>
        </div>
    )
}

export default CreateListing;
