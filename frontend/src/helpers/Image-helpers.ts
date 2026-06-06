import { ListingImage } from "../types/__generated__/graphql";

function getMainImageUrl(listingId: number | string): string {
    const baseUrl = `${import.meta.env.VITE_API_BASE}/images/listing/main/`;
    return `${baseUrl}${listingId}`;
}

function getImageUploadUrl(listingId: number | string): string {
    const baseUrl = `${import.meta.env.VITE_API_BASE}/images/upload/`;
    return `${baseUrl}${listingId}`;
}

function getImageUrl(image: ListingImage): string {
    const baseUrl = `${import.meta.env.VITE_API_BASE}/images/get/`;

    if (!image) {
        return `${baseUrl}undefined`;
    }

    return `${baseUrl}${image.id}`;
}

function getPlaceholderImageUrl(): string {
    const baseUrl = `${import.meta.env.VITE_API_BASE}/images/placeholder/`;
    return `${baseUrl}`;
}

export { getMainImageUrl, getImageUrl, getImageUploadUrl, getPlaceholderImageUrl }