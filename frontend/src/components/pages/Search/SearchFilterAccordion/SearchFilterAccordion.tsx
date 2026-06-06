import { useEffect, useState } from "react";
import AccordionOption from "../../../../interfaces/accordion-option.interface";
import "./SearchFilterAccordion.scss"

function SearchFilterAccordion(props: { title: string, options: AccordionOption[], valueChanged: (values: number[]) => void; }) {
    const [open, setOpen] = useState(false);
    const [selected, setSelected] = useState(props.options.filter(x => x.selected).map(x => x.value));

    function OnChange(value: number) {
        if (selected.includes(value)) {
            setSelected([...selected].filter(x => x !== value));
        } else {
            setSelected([...selected, value]);
        }
    }

    useEffect(() => {
        props.valueChanged(selected);
    }, [selected]);

    const selectOptions = props.options.map(x => {
        return (
            <div key={x.value} className="checkbox-row">
                <input defaultChecked={x.selected ? true : false} onClick={() => OnChange(x.value)} type="checkbox" name={x.value.toString()} /><span>{x.text}</span>
            </div>
        )
    });
    
    return (
        <div className="search-filter-accordion">
            <div className="accordion-header" onClick={() => setOpen(!open)}>
                <span>{props.title}</span>
                <span>v</span>
            </div>
            <div className={(open ? "visible" : "hidden") + " accordion-content"}>
                {selectOptions}
            </div>
        </div>
    )
}

export default SearchFilterAccordion;