import useProducts from '../hooks/useProducts';
import Grid from '@mui/material/Grid';



export default function Content() {


    const { products, loading, error } = useProducts();



    return (
        <main className="content">
            {loading && <p>Loading...</p>}
            {error && <p>Error: {error}</p>}

            <h2>Content</h2>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptas, voluptate.</p>
           

            <Grid container spacing={2}>
            {products.slice(0, 9).map((product) => (
                <Grid size={{ xs: 12, sm: 6, md: 4 }} key={product.id}>
                    <h3>{product.title}</h3>
                    <p>{product.description}</p>
                    <p>${product.price}</p>
                </Grid>
            ))}
            </Grid>
        </main>
    );
}