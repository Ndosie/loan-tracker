import { useAuth } from "../context/AuthContext";
import { deleteLoan, getLoans } from "../services/loan.service";
import { Form, Link, useLoaderData, redirect } from "react-router-dom";
import { Search } from "lucide-react";
import { useState } from "react";

export async function loader() {
  const loans = await getLoans();
  return { loans };
}

export async function action({ request }) {
  const formData = await request.formData();
  await deleteLoan(formData.get("loan_id"), formData.get("user_id"));
  alert("The request has been sent for approval");
  return redirect("/loans");
}

export default function Loans() {
  const { loans } = useLoaderData();
  const { user } = useAuth();
  const [searchTerm, setSearchTerm] = useState("");

  const filteredLoans = loans.filter(
    (loan) =>
      loan.customers?.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      loan.customers?.phone.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold">Loans</h2>
        </div>
        <div className="relative w-full max-w-md">
          <input
            type="search"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search loans by name or phone number..."
            className="w-full rounded-lg  bg-white border border-gray-200 py-2 pl-10 pr-4 focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 focus:outline-none"
          />

          <Search
            size={18}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
          />
        </div>
        <Link
          to="/loans/new"
          className="btn btn-primary w-full sm:w-auto text-center"
        >
          + Add Loan
        </Link>
      </div>
      {filteredLoans.length === 0 ? (
        <p className="p-3 text-sm text-gray-500 text-center">No loans</p>
      ) : (
        <div className="bg-white shadow rounded-2xl p-4 overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left border-b">
                <th className="p-3">Customer</th>
                <th className="p-3">Phone</th>
                <th className="p-3">Amount</th>
                <th className="p-3">Upfront</th>
                <th className="p-3">Installment</th>
                <th className="p-3">Duration</th>
                <th className="p-3">Status</th>
                <th className="p-3">Actions</th>
                <th className="p-3">View</th>
              </tr>
            </thead>

            <tbody>
              {filteredLoans.map((l) => (
                <tr key={l.id} className="border-b hover:bg-gray-50">
                  <td className="p-3">{l.customers?.name}</td>
                  <td className="p-3">{l.customers?.phone}</td>
                  <td className="p-3">{l.amount.toLocaleString()}</td>
                  <td className="p-3">{l.upfront_amount.toLocaleString()}</td>
                  <td className="p-3">
                    {l.installment_amount.toLocaleString()}
                  </td>
                  <td className="p-3">{l.duration} weeks</td>

                  <td className="p-3">
                    <span
                      className={
                        l.status === "completed"
                          ? "text-green-600 font-medium"
                          : "text-yellow-600 font-medium"
                      }
                    >
                      {l.status}
                    </span>
                  </td>

                  <td className="space-x-2">
                    <Link
                      to={`/loans/${l.id}/edit`}
                      className="px-3 py-1 text-xs bg-blue-500 text-white rounded"
                    >
                      Edit
                    </Link>
                    <Form
                      className="inline"
                      method="post"
                      action="delete"
                      onSubmit={(e) => {
                        if (
                          !confirm(
                            "Please confirm you want to delete this loan.",
                          )
                        ) {
                          e.preventDefault();
                        }
                      }}
                    >
                      <input type="hidden" name="loan_id" value={l.id} />
                      <input type="hidden" name="user_id" value={user.id} />
                      <button
                        type="submit"
                        className="px-3 py-1 text-xs bg-red-500 text-white rounded"
                      >
                        Delete
                      </button>
                    </Form>
                  </td>

                  <td>
                    <Link
                      to={`/loans/${l.id}`}
                      className="px-3 py-1 text-xs bg-blue-500 text-white rounded"
                    >
                      View
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
