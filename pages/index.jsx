import '../app/globals.css';
import ProductCard from "../app/components/ProductCard";
import ThemeToggle from '../app/components/themeToggle';
import { ThemeProvider } from '../context/ThemeContext';

export default function Home({ products }) {
  return (
    <main className='mt-8'>
       <ThemeProvider>
      <div className="">
        <h1 className="text-3xl font-bold mb-4 text-center">Product Showcase</h1>
      </div>
    <section className=" bg-gray-100 py-10 px-5 flex flex-wrap justify-center gap-8">
      {products.map((product) => (
        <ProductCard key={product.id} {...product} />
      ))}
    </section>
    <ThemeToggle />
    </ThemeProvider>
      </main>
  );
}

export async function getServerSideProps() {
  const res = await fetch("http://localhost:3000/api/products");
  const products = await res.json();
  return { props: { products } };
}
