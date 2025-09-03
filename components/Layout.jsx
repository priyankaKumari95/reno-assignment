export default function Layout({ children }) {
    return (
        <div className="min-h-screen bg-gray-50">
            <header className="bg-white shadow">
                <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
                    <h1 className="text-2xl font-semibold text-indigo-600">School Finder</h1>
                    <nav className="space-x-4">
                        <a href="/addSchool" className="text-sm font-medium text-gray-700 hover:text-indigo-600">Add School</a>
                        <a href="/showSchools" className="text-sm font-medium text-gray-700 hover:text-indigo-600">Show Schools</a>
                    </nav>
                </div>
            </header>


            <main className="max-w-6xl mx-auto px-4 py-8">{children}</main>


            <footer className="border-t mt-12 py-6 text-center text-sm text-gray-500">
                Built with ♥ for the assignment — follow instructions carefully
            </footer>
        </div>
    );
}