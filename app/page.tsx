import DashboardCharts from "../components/DashboardCharts";
import ConversionGauge from "../components/ConversionGauge";

export const metadata = {
  title: "Flex Dashboard",
};

export default function Home() {
  return (
    <div className="min-h-screen font-sans md:flex">
      <input id="sidebar-toggle" type="checkbox" className="peer hidden" />

      <aside className="fixed inset-y-0 left-0 z-30 w-64 bg-white p-6 shadow-xl transform -translate-x-full transition-transform duration-200 peer-checked:translate-x-0 md:relative md:translate-x-0 md:shadow-none">
        <div className="flex items-center gap-3 mb-10">
          <div className="bg-yellow-400 w-10 h-10 rounded-lg flex items-center justify-center font-bold text-white">
            R
          </div>
          <h1 className="text-xl font-bold">flex</h1>
        </div>

        <p className="text-gray-400 text-sm mb-4">Menu</p>

        <ul className="space-y-2">
          <li className="bg-gradient-to-r from-indigo-600 to-blue-500 text-white rounded-full px-4 py-3 flex items-center gap-3">
            <i className="fa-solid fa-house"></i>
            Dashboard
          </li>

          <li className="flex items-center gap-3 px-4 py-3 text-gray-600">
            <i className="fa-solid fa-bag-shopping"></i>
            Orders
          </li>

          <li className="flex items-center gap-3 px-4 py-3 text-gray-600">
            <i className="fa-solid fa-box"></i>
            Products
          </li>

          <li className="flex items-center gap-3 px-4 py-3 text-gray-600">
            <i className="fa-solid fa-chart-simple"></i>
            Analytics
          </li>

          <li className="flex items-center gap-3 px-4 py-3 text-gray-600">
            <i className="fa-solid fa-bullhorn"></i>
            Marketing
          </li>

          <li className="flex items-center justify-between px-4 py-3 text-gray-600">
            <div className="flex items-center gap-3">
              <i className="fa-solid fa-message"></i>
              Messages
            </div>
            <span className="bg-green-500 text-white text-xs px-2 py-1 rounded-full">
              29
            </span>
          </li>
        </ul>

        <p className="text-gray-400 text-sm mt-8 mb-3">Integrations</p>

        <ul className="space-y-3 text-gray-600">
          <li className="flex items-center gap-3">
            <i className="fa-brands fa-jira text-blue-500"></i>
            Jira
          </li>
          <li className="flex items-center gap-3">
            <i className="fa-brands fa-slack text-pink-500"></i>
            Slack
          </li>
          <li className="flex items-center gap-3">
            <i className="fa-solid fa-comment-dots text-blue-400"></i>
            Intercom
          </li>
        </ul>

        <div className="mt-10 text-gray-500 flex items-center gap-3">
          <i className="fa-solid fa-right-from-bracket"></i>
          Logout
        </div>
      </aside>

      <label
        htmlFor="sidebar-toggle"
        className="fixed inset-0 z-20 bg-black/40 opacity-0 pointer-events-none transition-opacity peer-checked:opacity-100 peer-checked:pointer-events-auto md:hidden"
        aria-hidden="true"
      />

      <main className="flex-1 p-6 md:p-8 overflow-y-auto">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between mb-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
            <label
              htmlFor="sidebar-toggle"
              className="md:hidden bg-white p-3 rounded-full shadow cursor-pointer"
              aria-label="Toggle menu"
            >
              <i className="fa-solid fa-bars"></i>
            </label>
            <button className="bg-white p-3 rounded-full shadow">
              <i className="fa-solid fa-arrow-left"></i>
            </button>

            <div className="relative w-full sm:w-96">
              <i className="fa-solid fa-magnifying-glass absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"></i>
              <input
                className="bg-white pl-12 pr-6 py-2 rounded-full w-full border border-gray-300 shadow outline-none"
                placeholder="Search"
              />
            </div>
          </div>

          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:divide-x sm:divide-gray-300">
            <div className="relative sm:px-4">
              <div className="relative w-10 h-10 rounded-full bg-white border border-gray-400 flex items-center justify-center">
                <i className="fa-regular fa-bell text-gray-400 text-xl z-0"></i>
                <span className="absolute top-1 right-1 bg-blue-500 w-3 h-3 rounded-full z-10"></span>
              </div>
            </div>

            <div className="text-sm text-gray-500 sm:px-4">
              Your Balance
              <div className="text-blue-600 font-bold">$5.456</div>
            </div>

            <div className="flex items-center gap-3 sm:px-4">
              <img
                src="https://i.pravatar.cc/40"
                alt="User avatar"
                className="rounded-full"
              />
              <span className="font-semibold text-blue-600">Hi, Lay</span>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between mb-6">
          <h2 className="text-2xl font-bold flex items-center gap-3">
            <span className="w-9 h-9 rounded-lg bg-blue-800 flex items-center justify-center">
              <i className="fa-solid fa-house text-white text-sm"></i>
            </span>
            Dashboard
          </h2>

          <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
            <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-full border border-gray-400 w-full sm:w-auto">
              <i className="fa-regular fa-calendar-days text-gray-400"></i>
              <select className="bg-transparent flex-1 text-gray-400 outline-none pr-4">
                <option>This Month</option>
              </select>
            </div>

            <button className="bg-emerald-500 text-white px-6 py-2 rounded-full shadow-xl shadow-emerald-400/30 w-full  sm:w-auto">
              <i className="fa-solid fa-download mr-2"></i>
              Download Report
            </button>
          </div>
        </div>

        <div className="p-6 bg-gray-100 rounded-2xl">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
            <div className="bg-white p-6 rounded-2xl shadow flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="bg-blue-100 text-indigo-500 rounded-full p-4 flex items-center justify-center">
                  <i className="fa-solid fa-cart-shopping text-xl"></i>
                </div>

                <div>
                  <p className="text-gray-400 text-sm">Total Sales</p>
                  <h3 className="text-3xl font-bold">263k</h3>
                </div>
              </div>

              <p className="text-green-500 text-sm">↑ 15.6%</p>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="bg-blue-100 text-indigo-500 rounded-full p-4 flex items-center justify-center">
                  <i className="fa-solid fa-users text-xl"></i>
                </div>

                <div>
                  <p className="text-gray-400 text-sm">Total Visitors</p>
                  <h3 className="text-3xl font-bold">35k</h3>
                </div>
              </div>

              <p className="text-red-500 text-sm">↓ 6.2%</p>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="bg-blue-100 text-indigo-500 rounded-full p-4 flex items-center justify-center">
                  <i className="fa-solid fa-bag-shopping text-xl"></i>
                </div>

                <div>
                  <p className="text-gray-400 text-sm">Total Orders</p>
                  <h3 className="text-3xl font-bold">165k</h3>
                </div>
              </div>

              <p className="text-green-500 text-sm">↑ 3.5%</p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="col-span-1 lg:col-span-2 bg-white p-6 rounded-2xl shadow">
              <div className="flex justify-between mb-4">
                <h3 className="font-semibold">Online Store Sessions</h3>
                <button className="border px-4 py-1 rounded-full text-sm">
                  View Report
                </button>
              </div>

              <div className="flex justify-between mb-6">
                <div className="flex items-center gap-4">
                  <div className="bg-blue-100 text-indigo-500 rounded-full p-4 flex items-center justify-center">
                    <i className="fa-solid fa-users text-xl"></i>
                  </div>

                  <div>
                    <p className="text-gray-400 text-sm">Visitors</p>
                    <h2 className="text-3xl font-bold">68</h2>
                  </div>
                </div>

                <div className="text-sm">
                  <p className="text-green-500">↑ 15.6%</p>
                  <p className="text-red-500">↓ 1.6%</p>
                </div>
              </div>

              <DashboardCharts />
            </div>

            <div className="space-y-6">
              <div className="bg-[url('/fondo.svg')] bg-cover bg-center bg-no-repeat bg-gradient-to-r from-indigo-600/80 to-purple-600/80 bg-blend-overlay text-white p-6 rounded-2xl">
                <h3 className="text-lg font-semibold mb-2">Need More Stats?</h3>
                <p className="text-sm mb-4">
                  Upgrade to pro for added benefits.
                </p>
                <button className="bg-emerald-500 text-white px-4 py-2 rounded-full flex items-center gap-3">
                <span className=" w-4 h-4 rounded-full flex items-center justify-center border border-white">
                  <i className="fa-solid fa-arrow-up text-white text-xs"></i>
                </span>
                Go Pro Now
              </button>
              </div>

              <div className="bg-white p-6 rounded-2xl shadow">
                <h3 className="font-semibold mb-4">Conversion</h3>

                <div className="mb-4">
                  <ConversionGauge value={72} />
                </div>

                <div className="flex justify-between mt-4 text-sm text-gray-500">
                  <span>Income $542,317</span>
                  <span>Expenses $497,456</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
