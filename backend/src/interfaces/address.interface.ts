import { customJoi } from "../validation/strip-html.ts"

interface Address {
    number: number
    name: string
    street: string
    town: string
    locality: string
    postcode: string
    country: string
}

const addressCreationSchema = customJoi.object({
    number: customJoi.number().optional().allow(null).min(0).max(9999),
    name: customJoi.string().allow('').max(60).htmlStrip(),
    street: customJoi.string().min(1).max(60).required().htmlStrip(),
    town: customJoi.string().min(1).max(30).required().htmlStrip(),
    locality: customJoi.string().min(1).max(30).required(),
    postcode: customJoi.string().min(1).max(30).required().regex(/^[a-z]{1,2}\d[a-z\d]?\s*\d[a-z]{2}$/i).htmlStrip(),
    country: customJoi.string().min(1).max(100).required().htmlStrip()
}).or('name', 'number')

export type { Address }
export { addressCreationSchema }