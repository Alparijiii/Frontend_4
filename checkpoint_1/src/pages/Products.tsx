import { useEffect, useState } from "react";
import { api } from "@/services/api";

type ProductType = {
    id: number;
    title: string;
    price: string;
    description: string;
}

export function Products(){
    const [products, setProducts] = useState<ProductType[]>([]);
    const [loading, setLoading] = useState(true);
    const [selectedProduct, setSelectedProduct] = useState<ProductType | null>(null)
    
    useEffect(() => {
    const fetchData = async () => {
        try{
            const res = await api.get("/products")
            setProducts(res.data)
        } catch (error) {
            console.error("Gagal memuat data", error);
        } finally {
            setLoading(false)
        }
    } 

    fetchData()
    }, [])

    return(
        <div className="container mx-auto p-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {products.map((product) => (
            <div 
                key={product.id} 
                className="bg-white dark:bg-gray-800 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 overflow-hidden">
                <div className="p-5 flex flex-col h-full">
                <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                    {product.title}
                </h2>
                <p className="text-2xl font-extrabold text-indigo-600 dark:text-indigo-400 mb-3">
                    $ {product.price}
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-4 flex-grow line-clamp-3">
                    {product.description}
                </p>
                <button className="mt-auto w-full py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors duration-200 font-semibold">
                    Product Detail
                </button>
                </div>
            </div>
            ))}
        </div>
        </div>
    )
}
