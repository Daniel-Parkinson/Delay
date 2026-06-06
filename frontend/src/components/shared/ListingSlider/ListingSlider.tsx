import LinkTile from "../LinkTile/LinkTile";
import { Swiper, SwiperSlide } from "swiper/react";
// import required modules
import { FreeMode, Mousewheel, Scrollbar } from "swiper/modules";
import "./ListingSlider.scss"
import { Listing } from "../../../types/__generated__/graphql";

function ListingSlider(props: {listings: Listing[], title: string}) {

    const sliderItems = props.listings?.map((x) => { 
        return (
            <SwiperSlide key={x.id} className="swiper-slide-wrapper">
                <LinkTile listing={x} />
            </SwiperSlide>
    )
    });

    return (
        <div className="listing-slider">
            <h2>{props.title}</h2>
            <Swiper
                style={{
                    //@ts-ignore
                    "--swiper-scrollbar-sides-offset": "0px"
                }}
                direction={"horizontal"}
                slidesPerView={"auto"}
                spaceBetween={20}
                freeMode={true}
                scrollbar={true}
                mousewheel={true}
                modules={[FreeMode, Scrollbar, Mousewheel]}
                className="mySwiper"
            >
                {sliderItems}
            </Swiper>
        </div>
    )

}

export default ListingSlider;