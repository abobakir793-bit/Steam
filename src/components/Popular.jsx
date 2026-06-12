import { Navigation, Pagination, Scrollbar, A11y } from 'swiper/modules';

import { Swiper, SwiperSlide } from 'swiper/react';

import '../App.css';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/scrollbar';

export default () => {
  return (
    <Swiper
      // install Swiper modules
      modules={[Navigation, Pagination, A11y]}
      spaceBetween={50}
      slidesPerView={1}
      navigation
      pagination = {false}
      onSwiper={(swiper) => console.log(swiper)}
      onSlideChange={() => console.log('slide change')} 
    >
    <SwiperSlide className='swiper-slide'>
      <div class="w-[1000px] h-[470px] flex m-auto shadow-2xl">

    <div class="w-[860px] h-full">
      <img src="https://images.steamusercontent.com/ugc/11849933347219945790/4DEF485FC10F91E10078BE6C50795AF7A2C13545/?imw=512&amp;imh=288&amp;ima=fit&amp;impolicy=Letterbox&amp;imcolor=%23000000&amp;letterbox=true" className="w-full h-full object-cover shadow-xl/30"/>
    </div>

    <div className="w-[430px] bg-[#07111c] p-4 flex flex-col">

      <h1 className="text-white text-[34px] font-light leading-none">CS2</h1>

      <div className="grid grid-cols-2 gap-2 mt-4">
        <img src="https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/730/ss_796601d9d67faf53486eeb26d0724347cea67ddc.1920x1080.jpg?t=1749053861" class="w-full h-[95px] object-cover hover:scale-[1.02] duration-200" />
        <img src="https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/730/ss_d830cfd0550fbb64d80e803e93c929c3abb02056.1920x1080.jpg?t=1749053861" class="w-full h-[95px] object-cover hover:scale-[1.02] duration-200" />
        <img src="https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/730/ss_13bb35638c0267759276f511ee97064773b37a51.1920x1080.jpg?t=1749053861" class="w-full h-[95px] object-cover hover:scale-[1.02] duration-200" />
        <img src="https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/730/ss_0f8cf82d019c614760fd20801f2bb4001da7ea77.1920x1080.jpg?t=1749053861" class="w-full h-[95px] object-cover hover:scale-[1.02] duration-200" />
      </div>

      <p className="text-white text-[18px] mt-4">
        Вы играли в игры с метками:
      </p>
      <div className="flex gap-2 mt-3">
        <span class="bg-[#2a475e] text-white text-[13px] px-2 py-1">
          Шутер от первого лица
        </span>

        <span className="bg-[#2a475e] text-white text-[13px] px-2 py-1">
          Шутер
        </span>
      </div>

      <div className="mt-auto flex  justify-between">

        <span class="text-white text-[22px]">
          Бесплатный продукт
        </span>


      </div>
    </div>
      </div>
      
    </SwiperSlide>

    <SwiperSlide>
      <div class="w-[1000px] h-[470px] flex m-auto shadow-2xl">

    <div class="w-[860px] h-full">
      <img src="https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/252490/header.jpg?t=1776257232" className="w-full h-full object-cover shadow-xl/30"/>
    </div>

    <div className="w-[430px] bg-[#07111c] p-4 flex flex-col">

      <h1 className="text-white text-[34px] font-light leading-none">CS2</h1>

      <div className="grid grid-cols-2 gap-2 mt-4">
        <img src="https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/252490/ss_271feae67943bdc141c1249aba116349397e9ba9.1920x1080.jpg?t=1776257232" class="w-full h-[95px] object-cover hover:scale-[1.02] duration-200" />
        <img src="https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/252490/ss_0e646f1a70e5cb8eed00efef8adb9579d40d5b2e.1920x1080.jpg?t=1776257232" class="w-full h-[95px] object-cover hover:scale-[1.02] duration-200" />
        <img src="https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/252490/ss_e825b087b95e51c3534383cfd75ad6e8038147c3.1920x1080.jpg?t=1778597738" class="w-full h-[95px] object-cover hover:scale-[1.02] duration-200" />
        <img src="https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/252490/ss_1c2d0d1eefee54f0c67626c74eb21699bbb0ef52.1920x1080.jpg?t=1778597738" class="w-full h-[95px] object-cover hover:scale-[1.02] duration-200"/>
      </div>

      <p className="text-white text-[18px] mt-4">
        Вы играли в игры с метками:
      </p>
      <div className="flex gap-2 mt-3">
        <span class="bg-[#2a475e] text-white text-[13px] px-2 py-1">
          Шутер от первого лица
        </span>

        <span className="bg-[#2a475e] text-white text-[13px] px-2 py-1">
          Шутер
        </span>
      </div>

      <div className="mt-auto flex  justify-between">

        <span class="text-white text-[22px]">
          Бесплатный продукт
        </span>


      </div>
    </div>
      </div>
      
    </SwiperSlide>
    
    </Swiper>
  );
};
