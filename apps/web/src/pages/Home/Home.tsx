import Layout from "../../components/layout/DashboardLayout";

function Home() {
  return (
    <Layout>
      <div className="space-y-4">
        <h1 className="text-4xl font-bold text-blue-500">
          Welcome to Kalki AI
        </h1>

        <p className="text-gray-600">
          Your AI Operating System
        </p>

        <button className="rounded-lg bg-blue-600 px-6 py-3 text-white hover:bg-blue-700">
          Get Started
        </button>
      </div>
    </Layout>
  );
}

export default Home;