import Layout from '../components/Layout';


export default function Home() {
    return (
        <Layout>
            <div className="text-center py-20">
                <h2 className="text-3xl font-bold">Welcome to the School Assignment</h2>
                <p className="mt-4 text-gray-600">Use the navigation to add schools or view the list.</p>
            </div>
        </Layout>
    );
}