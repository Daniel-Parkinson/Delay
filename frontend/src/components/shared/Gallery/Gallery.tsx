import "./Gallery.scss";
import { ListingImage } from "../../../types/__generated__/graphql";
import { Swiper, SwiperSlide } from "swiper/react";

import { Zoom, Navigation, Pagination } from "swiper/modules";
import { getImageUrl, getPlaceholderImageUrl } from "../../../helpers/Image-helpers";


function Gallery(props: { images: ListingImage[] }) {
    const imageItems = props.images?.map((x) => { 
        return (
            <SwiperSlide>
                <div className="swiper-zoom-container">
                    <img src={getImageUrl(x)} />
                </div>
            </SwiperSlide>
        )
    });

    return (
      <>
        <Swiper
          style={{
            //@ts-ignore
            "--swiper-navigation-color": "#fff",
            "--swiper-pagination-color": "#fff",
          }}
          zoom={true}
          navigation={true}
          loop={true}
          pagination={{
            clickable: true,
          }}      
          modules={[Zoom, Navigation, Pagination]}
          className="swiper-gallery"
        >
          { imageItems.length ? imageItems : 
          <SwiperSlide>
            <div className="swiper-zoom-container">
                <img src={getPlaceholderImageUrl()} />
            </div>
          </SwiperSlide> }
        </Swiper>
      </>
    )
}

export default Gallery;