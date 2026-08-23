import { useMemo, useState } from 'react';
import products from '../models/products';

export default function useShopController() {
    const [sort, setSort] = useState('default'); const [perPage, setPerPage] = useState(16); const [page, setPage] = useState(1);
    const sorted = useMemo(() => { const list = [...products]; if (sort === 'low') list.sort((a, b) => a.price - b.price); if (sort === 'high') list.sort((a, b) => b.price - a.price); if (sort === 'name') list.sort((a, b) => a.name.localeCompare(b.name)); return list }, [sort]);
    const totalPages = Math.ceil(sorted.length / perPage); const visible = sorted.slice((page - 1) * perPage, page * perPage);
    const changePerPage = v => { setPerPage(Number(v)); setPage(1) };
    return { products: visible, total: sorted.length, sort, setSort, perPage, changePerPage, page, setPage, totalPages };
}
