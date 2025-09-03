import { useEffect, useState } from 'react';
import axios from 'axios';
import Layout from '../components/Layout';
import SchoolCard from '../components/SchoolCard';

export default function ShowSchools() {
    const [schools, setSchools] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        (async () => {
            try {
                const res = await axios.get('/api/schools');
                setSchools(res.data);
            } catch (err) {
                console.error(err);
                alert('Failed to load schools');
            } finally {
                setLoading(false);
            }
        })();
    }, []);

    return (
        <Layout>
            <div>
                <div className="flex items-center justify-between mb-6">
                    <h2 className="text-2xl font-semibold">Schools</h2>
                    <p className="text-sm text-gray-500">{loading ? 'Loading...' : `${schools.length} schools found`}</p>
                </div>

                {loading ? (
                    <div>Loading...</div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                        {schools.map((s) => (
                            <SchoolCard key={s.id} school={s} />
                        ))}
                    </div>
                )}
            </div>
        </Layout>
    );
}