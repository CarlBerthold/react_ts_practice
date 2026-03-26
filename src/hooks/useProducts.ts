import { useState, useEffect, useCallback } from 'react';
import getProductsFromApi from '../services/api';
import type { Product } from '../types/products';


export default function useProducts() {
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    const refetch = useCallback(async () => {
        setLoading(true);
        setError(null);

        try {
        const data = (await getProductsFromApi()) as Product[];
        setProducts(data);
        } catch (err) {
        const message = err instanceof Error ? err.message : 'Unknown error';
        setError(message);
        } finally {
        setLoading(false);
        }
    }, []);

    useEffect(() => {
        void refetch();
    }, [refetch]);

    return { products, loading, error, refetch };
}