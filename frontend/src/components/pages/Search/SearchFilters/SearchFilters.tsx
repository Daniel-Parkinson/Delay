import SearchFilterAccordion from "../SearchFilterAccordion/SearchFilterAccordion";
import AccordionOption from "../../../../interfaces/accordion-option.interface";
import "./SearchFilters.scss"
import DeliveryOptions from "../../../../enums/delivery-options.enum";
import { useQuery } from "@apollo/client/react";
import { GET_CATEGORIES } from "./SearchFilters.graph";
import { useSearchParams } from "react-router";

function SearchFilters() {
    const [searchParams, setSearchParams] = useSearchParams();
    const categoriesQuery = useQuery(GET_CATEGORIES)

    let categories: AccordionOption[] = [];

    if (categoriesQuery.loading || categoriesQuery.error) return <></>

    categoriesQuery.data.categories.forEach(category => {
        categories.push({value: parseInt(category.id), text: category.name, selected: categoriesStringToArray(searchParams.get("categories")).includes(Number(category.id))})
    });


    let delivery: AccordionOption[] = [];

    delivery[0] = { text: "Collection", value: DeliveryOptions.Collection, selected: JSON.parse(searchParams.get("hasCollection"))}
    delivery[1] = { text: "Delivery", value: DeliveryOptions.Delivery, selected: JSON.parse(searchParams.get("hasDelivery"))}

    function categoriesArrayToString(categories: number[]): string {
        const stringCategories = categories.map(x => x.toString());
        return stringCategories.join(",");
    }

    function categoriesStringToArray(categories: string): number[] {
        if(!categories)
            return []

        return categories.split(",").map(x => Number(x));
    }

    function setParameter(key: string, value: string | boolean | number) {
        searchParams.set(key, value.toString());
        setSearchParams(searchParams);
    }

    function setCategories(values: number[]) {
        setParameter("categories", categoriesArrayToString(values))
    }

    function deliveryChanged(values: number[]) {
        if (values.includes(DeliveryOptions.Collection))
            setParameter("hasCollection", true); 
        else
            setParameter("hasCollection", false);

        if (values.includes(DeliveryOptions.Delivery))
            setParameter("hasDelivery", true);
        else
            setParameter("hasDelivery", false);
    }

    return (
        <div className="search-filter-container">
            <div className="title"><span>Filters</span></div>
            <SearchFilterAccordion title="Categories" options={categories} valueChanged={setCategories}/>
            <SearchFilterAccordion title="Delivery Options" options={delivery} valueChanged={deliveryChanged}/>
        </div>
    )
}

export default SearchFilters;