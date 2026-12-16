import ClientSection from './croomscon-icons/ClientSection';
import Image, { type StaticImageData } from 'next/image';
import { hexHash } from 'next/dist/shared/lib/hash';
import GameIcon from './croomscon-icons/game.png';
import CafeIcon from './croomscon-icons/cafe.png';
import CroomsConLogo from './croomscon-logo.png';
import WinIcon from './croomscon-icons/win.png';
import Fonts from '~/styles/fonts/fonts';
import Link from 'next/link';

type SectionData = { image: StaticImageData, name: string };

const sectionData: SectionData[] = [
    { image: GameIcon, name: 'Games' },
    { image: WinIcon, name: 'Prizes' },
    { image: CafeIcon, name: 'Food' },
];

export default function CroomsConAd() {
    return <Link className='min-w-full min-h-full bg-black p-5 rounded-xl block! **:cursor-[inherit]! text-white! no-underline'
                 href='https://www.croomscon.org' target='CBSH_AD_CROOMSCON'>
        <div className={`max-w-md mx-auto select-none ${Fonts['Torus']}`}>
            <span role='heading' className='block text-center'>
                <Image src={CroomsConLogo.src} width={CroomsConLogo.width} height={CroomsConLogo.height} priority
                       alt='CroomsCon' draggable='false' className='max-w-2/3 sm:max-w-2xs mx-auto' />
                <span className='block'>February 13th, 2027</span>
            </span>
            <div className='my-5 flex gap-5'>{ sectionData.map(data =>
                <div key={hexHash(data.name)} className='w-full flex-1 sm:flex items-center justify-center'>
                    <Image src={data.image} alt={`Icon for ${data.name}`} draggable='false' loading='lazy'
                           width={data.image.width} height={data.image.height}
                           className='max-w-8 max-sm:mx-auto sm:mr-2.5' />
                    <span role='heading' className='block text-center text-xl leading-none font-bold'>
                        {data.name}</span>
                </div>
            )}</div>
            <ClientSection />
            <div className='text-center mt-2.5'>
                <button className='bg-[rgb(255,153,0)] text-black! text-[1rem]'>Let's game!</button></div>
        </div>
    </Link>;
};