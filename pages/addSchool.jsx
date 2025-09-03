import { useForm } from 'react-hook-form';
import Layout from '../components/Layout';
import axios from 'axios';
import * as yup from 'yup';
import { yupResolver } from '@hookform/resolvers/yup';

const schema = yup.object().shape({
    name: yup.string().required('Name is required'),
    address: yup.string().required('Address is required'),
    city: yup.string().required('City is required'),
    state: yup.string().required('State is required'),
    contact: yup
        .string()
        .required('Contact is required')
        .matches(/^\d{7,15}$/, 'Enter a valid contact number'),
    email_id: yup.string().email('Enter a valid email').required('Email required'),
    image: yup.mixed().required('Image is required')
});

export default function AddSchool() {
    const { register, handleSubmit, formState: { errors, isSubmitting }, reset } = useForm({
        resolver: yupResolver(schema)
    });


    const onSubmit = async (data) => {
        try {
            const form = new FormData();
            form.append('name', data.name);
            form.append('address', data.address);
            form.append('city', data.city);
            form.append('state', data.state);
            form.append('contact', data.contact);
            form.append('email_id', data.email_id);
            form.append('image', data.image[0]);

            await axios.post('/api/schools', form, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });


            alert('School added successfully');
            reset();
        } catch (err) {
            console.error(err);
            alert('There was an error. Check console.');
        }
    };

    return (
        <Layout>
            <div className="max-w-2xl mx-auto bg-white p-6 rounded-lg shadow">
                <h2 className="text-2xl font-semibold mb-4">Add School</h2>
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700">School Name</label>
                        <input {...register('name')} className="mt-1 block w-full rounded-md border-gray-200 shadow-sm" />
                        {errors.name && <p className="text-xs text-red-600">{errors.name.message}</p>}
                    </div>


                    <div>
                        <label className="block text-sm font-medium text-gray-700">Address</label>
                        <textarea {...register('address')} className="mt-1 block w-full rounded-md border-gray-200 shadow-sm" rows={3} />
                        {errors.address && <p className="text-xs text-red-600">{errors.address.message}</p>}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700">City</label>
                            <input {...register('city')} className="mt-1 block w-full rounded-md border-gray-200 shadow-sm" />
                            {errors.city && <p className="text-xs text-red-600">{errors.city.message}</p>}
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">State</label>
                            <input {...register('state')} className="mt-1 block w-full rounded-md border-gray-200 shadow-sm" />
                            {errors.state && <p className="text-xs text-red-600">{errors.state.message}</p>}
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Contact</label>
                            <input {...register('contact')} className="mt-1 block w-full rounded-md border-gray-200 shadow-sm" />
                            {errors.contact && <p className="text-xs text-red-600">{errors.contact.message}</p>}
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700">Email</label>
                        <input {...register('email_id')} className="mt-1 block w-full rounded-md border-gray-200 shadow-sm" />
                        {errors.email_id && <p className="text-xs text-red-600">{errors.email_id.message}</p>}
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700">School Image</label>
                        <input type="file" accept="image/*" {...register('image')} className="mt-1" />
                        {errors.image && <p className="text-xs text-red-600">{errors.image.message}</p>}
                    </div>

                    <div className="flex items-center justify-end">
                        <button type="submit" disabled={isSubmitting} className="px-4 py-2 bg-indigo-600 text-white rounded-md">
                            {isSubmitting ? 'Saving...' : 'Add School'}
                        </button>
                    </div>
                </form>

            </div>
        </Layout>
    );
}