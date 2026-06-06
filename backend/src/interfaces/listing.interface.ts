import { customJoi } from "../validation/strip-html.ts"

interface Listing {
    title: string
    description: string
    price: number
    hasCollection: boolean
    hasDelivery: boolean
    postageCost: number
    statusId: number
    categoryId: number
}

const descriptionAllowedTags = ['p', 'br', 'ul', 'li', 'strong', 'u', 'i']

const listingCreationSchema = customJoi.object({
    title: customJoi.string().min(12).max(100).required().htmlStrip(),
    description: customJoi.string().min(12).max(2000).required().htmlStrip([...descriptionAllowedTags]),
    price: customJoi.number().min(0.01).max(1000000.00).required(),
    hasCollection: customJoi.boolean().required(),
    hasDelivery: customJoi.boolean().required(),
    postageCost: customJoi.number().min(0.00).max(500.00),
    categoryId: customJoi.number().required(),
    statusId: customJoi.number()
})

const listingEditSchema = customJoi.object({
    title: customJoi.string().min(12).max(100).htmlStrip(),
    description: customJoi.string().min(12).max(2000).htmlStrip([...descriptionAllowedTags]),
    price: customJoi.number().min(0.01).max(1000000.00),
    hasCollection: customJoi.boolean(),
    hasDelivery: customJoi.boolean(),
    postageCost: customJoi.number().min(0.00).max(500.00),
    categoryId: customJoi.number(),
    statusId: customJoi.number()
})

export type { Listing }
export { listingCreationSchema, listingEditSchema }