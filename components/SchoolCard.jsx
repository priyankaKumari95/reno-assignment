export default function SchoolCard({ school }) {
    return (
        <div className="bg-white rounded-lg shadow-sm overflow-hidden">
            <div className="h-40 w-full bg-gray-100 flex items-center justify-center">
                {school.image ? (
                    <img
                        src={school.image? school.image : './school.png'}
                        alt={school.name}
                        className="h-full w-full object-cover"
                    />
                ) : (
                    <div className="text-gray-400">No image</div>
                )}
            </div>
            <div className="p-4">
                <h3 className="font-semibold text-lg text-gray-800">{school.name}</h3>
                <p className="text-sm text-gray-600 mt-1">{school.address}</p>
                <p className="text-sm text-gray-600 mt-1">{school.city}</p>
            </div>
        </div>
    );
}