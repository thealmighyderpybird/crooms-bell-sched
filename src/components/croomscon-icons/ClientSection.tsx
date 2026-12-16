'use client';

import { useEffect, useState } from 'react';

type PriceData = { price: number, ends: Date };

const priceTable: PriceData[] = [
    { price: 20, ends: new Date('2026-12-01 00:00:00 EST') },
    { price: 25, ends: new Date('2027-01-01 00:00:00 EST') },
    { price: 35, ends: new Date('2027-02-01 00:00:00 EST') },
    { price: 40, ends: new Date('2027-02-13 00:00:00 EST') },
    { price: 50, ends: new Date('2027-02-13 18:00:00 EST') },
];

export default function ClientSection() {
    const [price, setPrice] = useState<PriceData>({ price: 0, ends: new Date('2027-02-13 18:00:00 EST') });
    const [locale, setLocale] = useState<string[]>([]);

    useEffect(() => {
        setPrice(priceTable.find(p => p.ends.getTime() > new Date().getTime())!);
        setLocale(navigator.languages as string[]);
    }, []);

    const priceFormatter = new Intl.NumberFormat(locale, { // @ts-ignore
        trailingZeroDisplay: 'stripIfInteger',
        style: 'currency',
        currency: 'USD',
    });

    const dateFormatter = new Intl.DateTimeFormat(locale, {
        month: 'long',
        day: 'numeric',
    });

    return (price && price.price > 0) ?
        <div className='text-center'>Tickets are currently <span className='text-xl font-bold'>
                {priceFormatter.format(price.price)}</span> until <span className='text-xl font-bold'>
                {dateFormatter.format(price.ends)}</span>!
    </div> : null;
};