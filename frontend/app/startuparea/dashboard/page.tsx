"use client";

function Card({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="bg-white rounded-xl shadow p-6 hover:shadow-lg transition">
      <h3 className="mb-2 font-semibold text-xl">{title}</h3>
      {children}
    </div>
  );
}

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <section 
        className="text-center py-16 text-gray-800" 
        style={{ background: 'linear-gradient(to right, #c7d2fe, #E4BEF8, #F8CACF)' }}
      >
        <div className="container mx-auto px-6">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Startup Dashboard</h1>
          <p className="text-lg md:text-xl max-w-2xl mx-auto mb-6">
            <span>Profile Overview, Visibility Stats, ...</span>
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <a 
              href="/startuparea/profile" 
              className="inline-block bg-white text-purple-600 font-semibold px-6 py-3 rounded-full shadow hover:bg-gray-100 transition"
            >
            My profil
            </a>
            <a 
              href="/startuparea/opportunities" 
              className="inline-block bg-purple-600 text-white font-semibold px-6 py-3 rounded-full shadow hover:bg-purple-700 transition"
            >
              Opportunities
            </a>
            <a 
              href="/startuparea/messaging" 
              className="inline-block bg-pink-500 text-white font-semibold px-6 py-3 rounded-full shadow hover:bg-pink-600 transition"
            >
              Instant Messaging
            </a>
          </div>
        </div>
      </section>

      <section className="py-16 container mx-auto px-6">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          <Card title="Statistiques">
            <ul className="space-y-2 text-gray-600">
              <li className="flex justify-between">
                <span>Views (7d):</span>
                <span className="font-medium">0</span>
              </li>
              <li className="flex justify-between">
                <span>News Contacts:</span>
                <span className="font-medium">0</span>
              </li>
              <li className="flex justify-between">
                <span>Last Updates:</span>
                <span className="font-medium">—</span>
              </li>
            </ul>
          </Card>
          <Card title="To Do">
            <ul className="space-y-2 text-gray-600">
                {/* AJOUTER UN TRUC OÙ ON PEUT AJOUTER DES TRUCS DANS LA TO DO LIST EN GROS  */}
            </ul>
          </Card>
          <Card title="Profile Overview">
            <p> je sais pas encore ???</p>
          </Card>
        </div>
      </section>
    </div>
  );
}