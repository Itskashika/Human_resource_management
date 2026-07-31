import { useEffect, useMemo, useState } from "react";
import { FaCalendarAlt, FaSyncAlt } from "react-icons/fa";

function HolidayPage({ isEmployee = false }) {
  const [holidays, setHolidays] = useState([]);
  const [selectedYear, setSelectedYear] = useState(new Date().getFullYear());
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [selectedMonth, setSelectedMonth] = useState("all");

  // Fetch Indian holidays
 const API_KEY = "wKxlMDqraI382TZ8DWCjB4pEu1657AWh";

const fetchIndianHolidays = async (year) => {
  try {
    setLoading(true);
    setError("");

    const url = `https://calendarific.com/api/v2/holidays?api_key=${API_KEY}&country=IN&year=${year}`;

    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    const result = await response.json();

    const formatted = result.response.holidays.map((holiday, index) => ({
      id: index + 1,
      name: holiday.name,
      date: holiday.date.iso,
      type: holiday.type?.[0] || "Holiday",
      description: holiday.description || holiday.name,
    }));

    setHolidays(formatted);
  } catch (err) {
    console.error(err);
    setError(`Unable to load holidays: ${err.message}`);
  } finally {
    setLoading(false);
  }
};

  useEffect(() => {
    fetchIndianHolidays(selectedYear);
  }, [selectedYear]);

  // Upcoming holidays (next 3)
  const upcomingHolidays = useMemo(() => {
    const today = new Date().toISOString().split("T")[0];

    return holidays
      .filter((holiday) => holiday.date >= today)
      .sort((a, b) => a.date.localeCompare(b.date))
      .slice(0, 3);
  }, [holidays]);

  // Filter holidays by selected month
const filteredHolidays = useMemo(() => {
  if (selectedMonth === "all") {
    return holidays;
  }

  return holidays.filter((holiday) => {
    const month = holiday.date.split("-")[1]; // YYYY-MM-DD
    return month === selectedMonth;
  });
}, [holidays, selectedMonth]);

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">
  {isEmployee ? "Company Holiday Calendar" : "Indian Holiday Calendar"}
</h1>

<p className="text-gray-500 mt-1">
  {isEmployee
    ? "Official company holidays and national holidays"
    : "Official Indian public holidays for the selected year"}
</p>
        </div>

        <div className="flex items-center gap-3">
          <select
            value={selectedYear}
            onChange={(e) => setSelectedYear(Number(e.target.value))}
            className="border rounded-xl px-4 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
          >
            <option value={2025}>2025</option>
            <option value={2026}>2026</option>
            <option value={2027}>2027</option>
          </select>
          <select
  value={selectedMonth}
  onChange={(e) => setSelectedMonth(e.target.value)}
  className="border rounded-xl px-4 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
>
  <option value="all">All Months</option>
  <option value="01">January</option>
  <option value="02">February</option>
  <option value="03">March</option>
  <option value="04">April</option>
  <option value="05">May</option>
  <option value="06">June</option>
  <option value="07">July</option>
  <option value="08">August</option>
  <option value="09">September</option>
  <option value="10">October</option>
  <option value="11">November</option>
  <option value="12">December</option>
</select>

          <button
            onClick={() => fetchIndianHolidays(selectedYear)}
            className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-xl hover:bg-blue-700 transition"
          >
            <FaSyncAlt />
            Refresh
          </button>
        </div>
      </div>

      {/* Error */}
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl">
          {error}
        </div>
      )}

      {/* Upcoming Holidays */}
      <div>
        <h2 className="text-xl font-semibold text-gray-800 mb-4">Upcoming Holidays</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {upcomingHolidays.length === 0 ? (
            <div className="col-span-full bg-white rounded-2xl border border-gray-100 p-6 text-center text-gray-500">
              No upcoming holidays found.
            </div>
          ) : (
            upcomingHolidays.map((holiday) => (
              <div
                key={holiday.id}
                className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 hover:shadow-md transition"
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-11 h-11 rounded-xl bg-orange-100 text-orange-600 flex items-center justify-center">
                    <FaCalendarAlt />
                  </div>

                  <div>
                    <h3 className="font-semibold text-gray-800">{holiday.name}</h3>
                    <p className="text-sm text-gray-500">{holiday.type} Holiday</p>
                  </div>
                </div>

                <p className="text-2xl font-bold text-gray-800">
                  {new Date(holiday.date).toLocaleDateString("en-IN", {
                    day: "numeric",
                    month: "short",
                  })}
                </p>

                <p className="text-sm text-gray-500 mt-2">{holiday.description}</p>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Holidays Table */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-xl font-semibold text-gray-800">
            All Holidays - {selectedYear}
          </h2>

          <span className="text-sm text-gray-500 bg-gray-100 px-3 py-1 rounded-full">
            {holidays.length} holidays
          </span>
        </div>

        {loading ? (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-blue-600 mx-auto"></div>
            <p className="text-gray-500 mt-3">Loading holidays...</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full">
              <thead>
                <tr className="text-left border-b border-gray-200">
                  <th className="py-3 px-4 font-semibold text-gray-700">Holiday Name</th>
                  <th className="py-3 px-4 font-semibold text-gray-700">Date</th>
                  <th className="py-3 px-4 font-semibold text-gray-700">Day</th>
                  <th className="py-3 px-4 font-semibold text-gray-700">Type</th>
                  <th className="py-3 px-4 font-semibold text-gray-700">Description</th>
                </tr>
              </thead>

              <tbody>
                {filteredHolidays.map((holiday) => {
                  const holidayDate = new Date(holiday.date);

                  return (
                    <tr key={holiday.id} className="border-b border-gray-100 hover:bg-gray-50">
                      <td className="py-4 px-4 font-medium text-gray-800">
                        {holiday.name}
                      </td>

                      <td className="py-4 px-4 text-gray-700">
                        {holidayDate.toLocaleDateString("en-IN", {
                          day: "numeric",
                          month: "long",
                          year: "numeric",
                        })}
                      </td>

                      <td className="py-4 px-4 text-gray-700">
                        {holidayDate.toLocaleDateString("en-IN", { weekday: "long" })}
                      </td>

                      <td className="py-4 px-4">
  {holiday.type === "National holiday" ? (
    <div className="flex items-center gap-2">
      <span className="px-3 py-1 rounded-full text-sm font-semibold bg-green-100 text-green-700 border border-green-200">
        Company Official Holiday
      </span>
    </div>
  ) : (
    <span className="px-3 py-1 rounded-full text-sm font-medium bg-gray-100 text-gray-600 border border-gray-200">
      {holiday.type}
    </span>
  )}
</td>

                      <td className="py-4 px-4 text-gray-600">{holiday.description}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default HolidayPage;