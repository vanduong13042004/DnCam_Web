import { useEffect, useState } from "react"
import brandService, { type BrandDto } from "../../../services/brandService"


const BrandManager = () => {
    const [brand,setBrand]=useState<BrandDto[]>([])
    useEffect(() => {
        fetchBrand();
    }, [])
    const fetchBrand = async () => {
        const data = await brandService.getAll();
        setBrand(data);
    }
}
export default BrandManager